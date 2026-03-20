import { createContext, useState, useEffect } from "react";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [currency, setCurrency] = useState("USD");
  const [selectedCoin, setSelectedCoin] = useState(null);
  const [selectedDuration, setSelectedDuration] = useState("24h");
  const [trendingCoin, setTrendingCoin] = useState({
    name: "Bitcoin",
    symbol: "BTC",
    id: "bitcoin",
  });
  const [trendingCoinPrice, setTrendingCoinPrice] = useState({});

  const getTopCoinData = async (id) => {
    try {
      const res = await fetch(`https://api.coingecko.com/api/v3/coins/${id}`);

      const data = await res.json();
      const market = data.market_data;

      const currentPrice = market.current_price.usd;

      const calcOldPrice = (percent) =>
        Math.round(currentPrice / (1 + percent / 100));

      const formattedData = [
        {
          name: "1D",
          price: calcOldPrice(market.price_change_percentage_24h),
        },
        {
          name: "1W",
          price: calcOldPrice(market.price_change_percentage_7d),
        },
        {
          name: "1M",
          price: calcOldPrice(market.price_change_percentage_30d),
        },
        {
          name: "1Y",
          price: calcOldPrice(market.price_change_percentage_1y),
        },
      ];
      setTrendingCoinPrice(formattedData);
    } catch (error) {
      console.log("Error fetching coin data:", error);
    }
  };

  useEffect(() => {
    if (trendingCoin.id) {
      getTopCoinData(trendingCoin.id);
    }
  }, [trendingCoin]);

  return (
    <AppContext.Provider
      value={{
        currency,
        setCurrency,
        selectedCoin,
        setSelectedCoin,
        selectedDuration,
        setSelectedDuration,
        trendingCoinPrice,
        setTrendingCoinPrice,
        trendingCoin,
        setTrendingCoin,
        getTopCoinData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
