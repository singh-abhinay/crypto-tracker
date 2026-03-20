import { createSlice } from "@reduxjs/toolkit";
import {
  getCoins,
  getTrending,
  getMarketStats,
  getChart,
  getTopCoinData,
} from "./cryptoThunks";

const initialState = {
  coins: [],
  trending: [],
  marketStats: [],
  chartData: [],
  watchlist: [],
  topCoinData: [],
  loading: false,
  error: null,
  trendingCoin: null,
};

const cryptoSlice = createSlice({
  name: "crypto",
  initialState,
  reducers: {
    addToWatchlist: (state, action) => {
      state.watchlist.push(action.payload);
    },
    removeFromWatchlist: (state, action) => {
      state.watchlist = state.watchlist.filter(
        (coin) => coin.id !== action.payload,
      );
    },
    setTrendingCoin: (state, action) => {
      state.trendingCoin = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(getCoins.pending, (state) => {
        state.loading = true;
      })
      .addCase(getCoins.fulfilled, (state, action) => {
        state.loading = false;
        state.coins = action.payload;
      })
      .addCase(getCoins.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });

    builder
      .addCase(getTrending.pending, (state) => {
        state.loading = true;
      })
      .addCase(getTrending.fulfilled, (state, action) => {
        state.loading = false;
        state.trending = action.payload;
      })
      .addCase(getTrending.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });

    builder
      .addCase(getMarketStats.pending, (state) => {
        state.loading = true;
      })
      .addCase(getMarketStats.fulfilled, (state, action) => {
        state.loading = false;
        state.marketStats = action.payload;
      })
      .addCase(getMarketStats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });

    builder
      .addCase(getChart.pending, (state) => {
        state.loading = true;
      })
      .addCase(getChart.fulfilled, (state, action) => {
        state.loading = false;
        state.chartData = action.payload;
      })
      .addCase(getChart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });

    builder
      .addCase(getTopCoinData.pending, (state) => {
        state.loading = true;
      })
      .addCase(getTopCoinData.fulfilled, (state, action) => {
        state.loading = false;
        state.topCoinData = action.payload;
      })
      .addCase(getTopCoinData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { addToWatchlist, removeFromWatchlist, setTrendingCoin } =
  cryptoSlice.actions;

export default cryptoSlice.reducer;
