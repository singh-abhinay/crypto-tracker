import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  fetchCoins,
  fetchTrending,
  fetchMarketStats,
  fetchChart,
  fetchTopCoinData,
} from "../../services/cryptoApi";

export const getCoins = createAsyncThunk("crypto/getCoins", async () => {
  const res = await fetchCoins();
  return res.data;
});

export const getTrending = createAsyncThunk("crypto/getTrending", async () => {
  const res = await fetchTrending();
  return res.data.coins;
});

export const getMarketStats = createAsyncThunk(
  "crypto/getMarketStats",
  async () => {
    const res = await fetchMarketStats();

    const data = res.data.data;

    return [
      {
        title: "Active Cryptocurrencies",
        value: data.active_cryptocurrencies,
      },
      {
        title: "Markets",
        value: data.markets,
      },
      {
        title: "Total Market Cap",
        value: "$" + data.total_market_cap.usd.toLocaleString(),
      },
      {
        title: "24h Volume",
        value: "$" + data.total_volume.usd.toLocaleString(),
      },
    ];
  },
);

export const getChart = createAsyncThunk("crypto/getChart", async (id) => {
  const res = await fetchChart(id);
  return res.data.prices;
});

export const getTopCoinData = createAsyncThunk(
  "crypto/getTopCoinData",
  async () => {
    const res = await fetchTopCoinData();
    return res.data;
  },
);
