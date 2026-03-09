import React from "react";

export default function Banner() {
  return (
    <section className="bg-gray-900 text-white min-h-[60vh] flex items-center">
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Track Cryptocurrency Prices
        </h1>
        <p className="text-gray-400 text-lg md:text-xl mb-8">
          Monitor real-time prices of Bitcoin, Ethereum and thousands of
          cryptocurrencies in one place.
        </p>
        <div className="flex justify-center gap-4">
          <button className="bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-lg font-semibold">
            Explore Coins
          </button>

          <button className="border border-gray-500 hover:bg-gray-800 px-6 py-3 rounded-lg">
            View Market
          </button>
        </div>
      </div>
    </section>
  );
}
