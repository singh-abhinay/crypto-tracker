import React from "react";
import Banner from "../components/Banner";
import MarketStats from "../components/MarketStats";
import MarketChart from "../components/MarketChart";
import TrendingCoins from "../components/TrendingCoins";
import CryptoTable from "../components/CryptoTable";
import TopMovers from "../components/TopMovers";

export default function Homepage() {
  return (
    <div className="main-content">
      <Banner />
      <MarketStats />
      <MarketChart />
      <TrendingCoins />
      <CryptoTable />
      <TopMovers />
    </div>
  );
}
