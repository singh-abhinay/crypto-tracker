import React from "react";

const coins = [
  {
    name: "Bitcoin",
    symbol: "BTC",
    price: "$51,240",
    change: "+2.3%",
    img: "https://assets.coingecko.com/coins/images/1/large/bitcoin.png",
  },
  {
    name: "Ethereum",
    symbol: "ETH",
    price: "$3,120",
    change: "+1.8%",
    img: "https://assets.coingecko.com/coins/images/279/large/ethereum.png",
  },
  {
    name: "Solana",
    symbol: "SOL",
    price: "$142",
    change: "+4.1%",
    img: "https://assets.coingecko.com/coins/images/4128/large/solana.png",
  },
  {
    name: "Cardano",
    symbol: "ADA",
    price: "$0.62",
    change: "-0.9%",
    img: "https://assets.coingecko.com/coins/images/975/large/cardano.png",
  },
];

export default function TrendingCoins() {
  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-10">Trending Coins</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {coins.map((coin) => (
            <div
              key={coin.name}
              className="bg-white rounded-xl shadow-md p-6 flex items-center gap-4 hover:shadow-lg transition"
            >
              <img src={coin.img} alt={coin.name} className="w-10 h-10" />

              <div>
                <h3 className="font-semibold">{coin.name}</h3>
                <p className="text-sm text-gray-500">{coin.symbol}</p>
              </div>

              <div className="ml-auto text-right">
                <p className="font-semibold">{coin.price}</p>
                <p
                  className={`text-sm ${
                    coin.change.includes("+")
                      ? "text-green-500"
                      : "text-red-500"
                  }`}
                >
                  {coin.change}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
