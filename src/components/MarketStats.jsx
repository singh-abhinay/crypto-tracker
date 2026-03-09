import React from "react";

export default function MarketStats() {
  const stats = [
    {
      title: "Market Cap",
      value: "$2.35T",
    },
    {
      title: "24h Volume",
      value: "$85B",
    },
    {
      title: "BTC Dominance",
      value: "51%",
    },
    {
      title: "Active Cryptocurrencies",
      value: "10,234",
    },
  ];

  return (
    <div className="bg-gray-100 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10">
          Global Crypto Market Stats
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition"
            >
              <h3 className="text-gray-500 text-sm uppercase">{stat.title}</h3>

              <p className="text-2xl font-bold text-gray-900 mt-2">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
