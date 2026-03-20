import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromWatchlist } from "../features/crypto/cryptoSlice";

export default function Watchlist() {
  const dispatch = useDispatch();
  const { watchlist } = useSelector((state) => state.crypto);

  const handleRemove = (id) => {
    dispatch(removeFromWatchlist(id));
  };

  return (
    <div className="bg-gray-900 text-white py-10 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <h1 className="text-3xl font-bold mb-8">Your Watchlist</h1>

        {watchlist.length === 0 ? (
          <div className="text-center text-gray-400 py-10">
            No coins in watchlist ⭐
          </div>
        ) : (
          <div className="overflow-x-auto bg-gray-800 rounded-lg">
            <table className="w-full text-left min-w-[650px]">
              <thead className="bg-gray-700 text-gray-300 text-sm uppercase">
                <tr>
                  <th className="px-3 md:px-6 py-3">#</th>
                  <th className="px-3 md:px-6 py-3">Coin</th>
                  <th className="px-3 md:px-6 py-3">Price</th>
                  <th className="px-3 md:px-6 py-3">24h Change</th>
                  <th className="px-3 md:px-6 py-3">Market Cap</th>
                  <th className="px-3 md:px-6 py-3">Remove</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-700">
                {watchlist.map((coin, index) => (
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
                      ${coin.current_price?.toLocaleString?.() || "—"}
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

                    <td className="px-3 md:px-6 py-3">
                      ${coin.market_cap?.toLocaleString?.() || "—"}
                    </td>

                    <td
                      className="px-3 md:px-6 py-3 cursor-pointer text-red-400"
                      onClick={() => handleRemove(coin.id)}
                    >
                      ❌
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
