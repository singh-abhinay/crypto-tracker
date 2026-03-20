import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getCoins } from "../features/crypto/cryptoThunks";
import {
  addToWatchlist,
  removeFromWatchlist,
} from "../features/crypto/cryptoSlice";

const CryptoTable = () => {
  const dispatch = useDispatch();
  const { coins, loading, watchlist } = useSelector((state) => state.crypto);

  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const coinsPerPage = 10;

  useEffect(() => {
    dispatch(getCoins());
  }, [dispatch]);

  const searchCryptoCoin = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const filteredCoins = coins.filter((coin) => {
    const term = searchTerm.trim().toLowerCase();

    return (
      coin.name.toLowerCase().includes(term) ||
      coin.symbol.toLowerCase().includes(term)
    );
  });

  const indexOfLastCoin = currentPage * coinsPerPage;
  const indexOfFirstCoin = indexOfLastCoin - coinsPerPage;

  const currentCoins = filteredCoins.slice(indexOfFirstCoin, indexOfLastCoin);

  const totalPages = Math.ceil(filteredCoins.length / coinsPerPage);

  const isInWatchlist = (coinId) => {
    return watchlist.some((item) => item.id === coinId);
  };

  const handleWatchlist = (coin) => {
    if (isInWatchlist(coin.id)) {
      dispatch(removeFromWatchlist(coin.id));
    } else {
      dispatch(addToWatchlist(coin));
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-10">
        <p className="text-gray-400">Loading...</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-900 text-white py-10">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <h1 className="text-3xl font-bold mb-8">Crypto Market</h1>

        <div className="mb-6">
          <input
            type="text"
            placeholder="Search cryptocurrency..."
            value={searchTerm}
            onChange={searchCryptoCoin}
            className="w-full md:w-80 px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none"
          />
        </div>

        <div className="overflow-x-auto bg-gray-800 rounded-lg">
          <table className="w-full text-left min-w-[650px]">
            <thead className="bg-gray-700 text-gray-300 text-sm uppercase sticky top-0">
              <tr>
                <th className="px-3 md:px-6 py-3">#</th>
                <th className="px-3 md:px-6 py-3">Coin</th>
                <th className="px-3 md:px-6 py-3">Price</th>
                <th className="px-3 md:px-6 py-3">24h Change</th>
                <th className="px-3 md:px-6 py-3 hidden md:table-cell">
                  Market Cap
                </th>
                <th className="px-3 md:px-6 py-3">Watchlist</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-700">
              {filteredCoins.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-6 text-gray-400">
                    No coins found
                  </td>
                </tr>
              ) : (
                currentCoins.map((coin, index) => (
                  <tr key={coin.id} className="hover:bg-gray-700 transition">
                    <td className="px-3 md:px-6 py-3">
                      {indexOfFirstCoin + index + 1}
                    </td>

                    <td className="px-3 md:px-6 py-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={coin.image}
                          alt={coin.name}
                          className="w-6 h-6"
                        />
                        <div>
                          <p className="font-semibold">{coin.name}</p>
                          <p className="text-gray-400 text-sm">
                            {coin.symbol.toUpperCase()}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-3 md:px-6 py-3">
                      ${coin.current_price.toLocaleString()}
                    </td>

                    <td
                      className={`px-3 md:px-6 py-3 ${
                        coin?.price_change_percentage_24h > 0
                          ? "text-green-400"
                          : "text-red-400"
                      }`}
                    >
                      {coin?.price_change_percentage_24h?.toFixed(2) ?? "0.00"}%
                    </td>

                    <td className="px-3 md:px-6 py-3 hidden md:table-cell">
                      ${coin.market_cap.toLocaleString()}
                    </td>

                    <td
                      className="px-3 md:px-6 py-3 cursor-pointer text-xl"
                      onClick={() => handleWatchlist(coin)}
                    >
                      {isInWatchlist(coin.id) ? "⭐" : "☆"}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {filteredCoins.length > 0 && (
          <>
            <div className="flex justify-center items-center gap-4 mt-6">
              <button
                onClick={() => setCurrentPage((prev) => prev - 1)}
                disabled={currentPage === 1}
                className="px-4 py-2 bg-gray-700 rounded disabled:opacity-50"
              >
                Prev
              </button>

              <span className="text-gray-300">
                Page {currentPage} of {totalPages}
              </span>

              <button
                onClick={() => setCurrentPage((prev) => prev + 1)}
                disabled={currentPage === totalPages}
                className="px-4 py-2 bg-gray-700 rounded disabled:opacity-50"
              >
                Next
              </button>
            </div>

            <div className="flex justify-center mt-4 gap-2 flex-wrap">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`px-3 py-1 rounded ${
                    currentPage === i + 1 ? "bg-green-500" : "bg-gray-700"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CryptoTable;
