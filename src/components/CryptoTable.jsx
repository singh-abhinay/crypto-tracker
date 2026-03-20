import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getCoins } from "../features/crypto/cryptoThunks";

const CryptoTable = () => {
  const dispatch = useDispatch();
  const { coins, loading } = useSelector((state) => state.crypto);

  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    dispatch(getCoins());
  }, [dispatch]);

  const searchCryptoCoin = (e) => {
    setSearchTerm(e.target.value);
  };

  const filteredCoins = coins.filter((coin) => {
    const term = searchTerm.trim().toLowerCase();

    return (
      coin.name.toLowerCase().includes(term) ||
      coin.symbol.toLowerCase().includes(term)
    );
  });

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
                filteredCoins.map((coin, index) => (
                  <tr key={coin.id} className="hover:bg-gray-700 transition">
                    <td className="px-3 md:px-6 py-3">{index + 1}</td>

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

                    <td className="px-3 md:px-6 py-3 cursor-pointer">⭐</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CryptoTable;
