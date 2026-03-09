import React from "react";

const CryptoTable = () => {
  return (
    <div className="bg-gray-900 text-white py-10">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <h1 className="text-3xl font-bold mb-8">Crypto Market</h1>
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search cryptocurrency..."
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
              <tr className="hover:bg-gray-700 transition">
                <td className="px-3 md:px-6 py-3">1</td>

                <td className="px-3 md:px-6 py-3">
                  <div className="flex items-center gap-3">
                    <img
                      src="https://assets.coingecko.com/coins/images/1/large/bitcoin.png"
                      alt="btc"
                      className="w-6 h-6"
                    />
                    <div>
                      <p className="font-semibold">Bitcoin</p>
                      <p className="text-gray-400 text-sm">BTC</p>
                    </div>
                  </div>
                </td>

                <td className="px-3 md:px-6 py-3">$43,200</td>

                <td className="px-3 md:px-6 py-3 text-green-400">+2.34%</td>

                <td className="px-3 md:px-6 py-3 hidden md:table-cell">
                  $840B
                </td>

                <td className="px-3 md:px-6 py-3 cursor-pointer">⭐</td>
              </tr>
              <tr className="hover:bg-gray-700 transition">
                <td className="px-3 md:px-6 py-3">2</td>

                <td className="px-3 md:px-6 py-3">
                  <div className="flex items-center gap-3">
                    <img
                      src="https://assets.coingecko.com/coins/images/279/large/ethereum.png"
                      alt="eth"
                      className="w-6 h-6"
                    />
                    <div>
                      <p className="font-semibold">Ethereum</p>
                      <p className="text-gray-400 text-sm">ETH</p>
                    </div>
                  </div>
                </td>

                <td className="px-3 md:px-6 py-3">$2,450</td>

                <td className="px-3 md:px-6 py-3 text-red-400">-1.20%</td>

                <td className="px-3 md:px-6 py-3 hidden md:table-cell">
                  $290B
                </td>

                <td className="px-3 md:px-6 py-3 cursor-pointer">⭐</td>
              </tr>

              <tr className="hover:bg-gray-700 transition">
                <td className="px-3 md:px-6 py-3">3</td>

                <td className="px-3 md:px-6 py-3">
                  <div className="flex items-center gap-3">
                    <img
                      src="https://assets.coingecko.com/coins/images/4128/large/solana.png"
                      alt="sol"
                      className="w-6 h-6"
                    />
                    <div>
                      <p className="font-semibold">Solana</p>
                      <p className="text-gray-400 text-sm">SOL</p>
                    </div>
                  </div>
                </td>

                <td className="px-3 md:px-6 py-3">$98.32</td>

                <td className="px-3 md:px-6 py-3 text-green-400">+5.67%</td>

                <td className="px-3 md:px-6 py-3 hidden md:table-cell">$42B</td>

                <td className="px-3 md:px-6 py-3 cursor-pointer">⭐</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CryptoTable;
