import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getTopGainerAndLooser } from "../features/crypto/cryptoThunks";
import { AppContext } from "../context/AppContext";
import { useContext } from "react";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const chartData = [
  { name: "BTC", change: 4.5 },
  { name: "ETH", change: 3.2 },
  { name: "SOL", change: 6.8 },
  { name: "AVAX", change: 5.1 },
  { name: "DOT", change: 2.7 },
];

const durations = ["1h", "24h", "7d", "14d", "30d", "60d", "1y"];

export default function TopMovers() {
  const { selectedDuration, setSelectedDuration } = useContext(AppContext);
  const dispatch = useDispatch();
  const { topGainerLooser, loading } = useSelector((state) => state.crypto);

  useEffect(() => {
    dispatch(getTopGainerAndLooser());
  }, [dispatch, selectedDuration]);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-10">
        <p className="text-gray-400">Loading...</p>
      </div>
    );
  }
  return (
    <div className="bg-gray-900 text-white py-10">
      <div className="max-w-7xl mx-auto px-4">
        {/* Title */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <h1 className="text-3xl font-bold">Top Crypto Movers</h1>

          {/* Duration Selector */}
          <div className="flex flex-wrap gap-2 mt-4 md:mt-0">
            {durations.map((duration) => (
              <button
                key={duration}
                onClick={() => setSelectedDuration(duration)}
                className={`px-3 py-1 rounded text-sm border transition
                ${
                  selectedDuration === duration
                    ? "bg-blue-500 border-blue-500 text-white"
                    : "border-gray-600 text-gray-300 hover:bg-gray-700"
                }`}
              >
                {duration}
              </button>
            ))}
          </div>
        </div>

        {/* Tables */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Top Gainers */}
          <div className="bg-gray-800 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-green-400 mb-5">
              Top Gainers ({selectedDuration})
            </h2>

            <table className="w-full text-sm">
              <tbody className="divide-y divide-gray-700">
                {topGainerLooser.length > 0 ? (
                  topGainerLooser.top_gainers.map((coin) => (
                    <tr key={coin.id} className="hover:bg-gray-700">
                      <td className="py-3 flex items-center gap-2">
                        <img src={coin.image} className="w-5 h-5" />
                        {coin.symbol.toUpperCase()}
                      </td>
                      <td className="text-right text-green-400">
                        +{coin.usd_24h_change.toFixed(2)}%
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td className="py-3 text-center text-gray-400" colSpan={2}>
                      No data available for the selected duration for Gainers.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Top Losers */}
          <div className="bg-gray-800 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-red-400 mb-5">
              Top Losers ({selectedDuration})
            </h2>

            <table className="w-full text-sm">
              <tbody className="divide-y divide-gray-700">
                {topGainerLooser.length > 0 ? (
                  topGainerLooser.top_gainers.map((coin) => (
                    <tr key={coin.id} className="hover:bg-gray-700">
                      <td className="py-3 flex items-center gap-2">
                        <img src={coin.image} className="w-5 h-5" />
                        {coin.symbol.toUpperCase()}
                      </td>
                      <td className="text-right text-green-400">
                        +{coin.usd_24h_change.toFixed(2)}%
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td className="py-3 text-center text-gray-400" colSpan={2}>
                      No data available for the selected duration for loosers.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Chart Section */}

        <div className="bg-gray-800 rounded-lg p-6 mt-10">
          <h2 className="text-xl font-semibold mb-6">
            Performance Chart ({selectedDuration})
          </h2>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <XAxis dataKey="name" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip />

              <Line
                type="monotone"
                dataKey="change"
                stroke="#4ade80"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
