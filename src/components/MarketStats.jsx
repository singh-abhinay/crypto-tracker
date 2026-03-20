import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getMarketStats } from "../features/crypto/cryptoThunks";

export default function MarketStats() {
  const dispatch = useDispatch();
  const { marketStats, loading } = useSelector((state) => state.crypto);

  useEffect(() => {
    dispatch(getMarketStats());
  }, [dispatch]);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-10">
        <p className="text-gray-400">Loading...</p>
      </div>
    );
  }
  return (
    <div className="bg-gray-100 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10">
          Global Crypto Market Stats
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {marketStats.length > 0 ? (
            marketStats.map((stat, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition"
              >
                <h3 className="text-gray-500 text-sm uppercase">
                  {stat.title}
                </h3>

                <p className="text-2xl font-bold text-gray-900 mt-2">
                  {stat.value}
                </p>
              </div>
            ))
          ) : (
            <div className="text-2xl font-bold text-gray-900 mt-2">
              <p className="text-gray-400">No market stats found.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
