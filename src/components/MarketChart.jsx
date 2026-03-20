import React, { useState, useContext } from "react";
import { AppContext } from "../context/AppContext";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function MarketChart() {
  const { trendingCoinPrice, trendingCoin } = useContext(AppContext);
  return (
    <section className="bg-gray-900 py-12 px-6">
      <div className="max-w-7xl mx-auto bg-gray-800 p-6 rounded-xl shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
          <div>
            <h2 className="text-white text-2xl font-semibold">
              {trendingCoin.name} Market Trend
            </h2>
            <p className="text-gray-400 text-sm mt-1">
              {trendingCoin.name} ({trendingCoin.symbol}) Price Movement
            </p>
          </div>
        </div>

        {trendingCoinPrice.length > 0 ? (
          <ResponsiveContainer width="100%" height={320}>
            <LineChart data={trendingCoinPrice}>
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
        ) : (
          <div className="flex justify-center items-center py-10">
            <p className="text-gray-400">Loading chart data...</p>
          </div>
        )}
      </div>
    </section>
  );
}

export default MarketChart;
