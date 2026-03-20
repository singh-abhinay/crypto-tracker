import axios from "axios";

const API = axios.create({
  baseURL: "https://api.coingecko.com/api/v3",
});

export const fetchCoins = () =>
  API.get("/coins/markets", {
    params: {
      vs_currency: "usd",
      order: "market_cap_desc",
      per_page: 100,
      page: 1,
      sparkline: false,
    },
  });

export const fetchTrending = () => API.get("/search/trending");

export const fetchMarketStats = () => API.get("/global");

export const fetchChart = (id) =>
  API.get(`/coins/${id}/market_chart`, {
    params: {
      vs_currency: "usd",
      days: 7,
    },
  });

export const fetchTopCoinData = (id) => API.get(`/coins/${id}`);
