import { useEffect, useContext } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getTrending } from "../features/crypto/cryptoThunks";
//import { AppContext } from "../context/AppContext";
import { setTrendingCoin } from "../features/crypto/cryptoSlice";

export default function TrendingCoins() {
  const dispatch = useDispatch();
  const { trending, loading, trendingCoin } = useSelector(
    (state) => state.crypto,
  );

  //const { trendingCoin, setTrendingCoin } = useContext(AppContext);

  useEffect(() => {
    dispatch(getTrending());
  }, [dispatch]);

  useEffect(() => {
    if (trending.length > 0) {
      const firstCoin = {
        name: trending[0].item.name,
        symbol: trending[0].item.symbol,
        id: trending[0].item.id,
      };

      //setTrendingCoin(firstCoin);
      dispatch(setTrendingCoin(firstCoin));
    }
  }, [trending, dispatch]); //[trending, setTrendingCoin] USING REDUX INSTEAD OF CONTEXT FOR TRENDING COIN

  const handleCoinClick = (coin) => {
    const selectedCoin = {
      name: coin.item.name,
      symbol: coin.item.symbol,
      id: coin.item.id,
    };

    //setTrendingCoin(selectedCoin); USING REDUX INSTEAD OF CONTEXT FOR TRENDING COIN
    dispatch(setTrendingCoin(selectedCoin));
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-10">
        <p className="text-gray-400">Loading...</p>
      </div>
    );
  }

  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-10">Trending Coins</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {trending.length > 0 ? (
            trending.map((coin) => (
              <div
                key={coin.item.id}
                onClick={() => handleCoinClick(coin)}
                className={`cursor-pointer bg-white rounded-xl shadow-md p-6 flex items-center gap-4 hover:shadow-lg transition
                ${
                  trendingCoin?.id === coin.item.id
                    ? "border-2 border-green-500"
                    : ""
                }`}
              >
                <img
                  src={coin.item.large}
                  alt={coin.item.name}
                  className="w-10 h-10"
                />

                <div>
                  <h3 className="font-semibold">{coin.item.name}</h3>
                  <p className="text-sm text-gray-500">
                    {coin.item.symbol.toUpperCase()}
                  </p>
                </div>

                <div className="ml-auto text-right">
                  <p className="font-semibold">
                    ${coin.item.data.price.toFixed(2)}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <div className="col-12 text-center py-5">
              <p className="text-gray-400">No trending coins found.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
