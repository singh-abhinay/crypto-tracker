import React, { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const durations = ["1h", "24h", "7d", "14d", "30d", "60d", "1y"];

const data = [
  { name: "Mon", price: 42000 },
  { name: "Tue", price: 43500 },
  { name: "Wed", price: 41000 },
  { name: "Thu", price: 46000 },
  { name: "Fri", price: 48000 },
  { name: "Sat", price: 47000 },
  { name: "Sun", price: 49500 },
];

function MarketChart() {
  const [duration, setDuration] = useState("24h");

  return (
    <section className="bg-gray-900 py-12 px-6">
      <div className="max-w-7xl mx-auto bg-gray-800 p-6 rounded-xl shadow-lg">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
          <div>
            <h2 className="text-white text-2xl font-semibold">
              Bitcoin Market Trend
            </h2>
            <p className="text-gray-400 text-sm mt-1">BTC Price Movement</p>
          </div>

          {/* Duration buttons */}
          <div className="flex flex-wrap gap-2 mt-4 md:mt-0">
            {durations.map((d) => (
              <button
                key={d}
                onClick={() => setDuration(d)}
                className={`px-3 py-1 text-sm rounded-md transition ${
                  duration === d
                    ? "bg-green-400 text-black"
                    : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Chart */}
        <ResponsiveContainer width="100%" height={320}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="name" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="price"
              stroke="#4ade80"
              strokeWidth={3}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

export default MarketChart;
