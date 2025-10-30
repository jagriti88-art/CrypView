import React, { useEffect, useState } from "react";

export default function App() {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function fetchCoins() {
      const res = await fetch(
        "https://api.coingecko.com/api/v3/coins/markets?vs_currency=inr&order=market_cap_desc&per_page=10&page=1&sparkline=false"
      );
      const data = await res.json();
      setCoins(data);
      setLoading(false);
    }
    fetchCoins();
  }, []);

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <header className="w-full flex justify-between items-center px-6 py-4 bg-gray-900 shadow-md border-b border-gray-800">
        <h1 className="text-3xl font-extrabold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          CrypView 💹
        </h1>
        <nav className="flex gap-6 text-gray-300">
          <button className="hover:text-cyan-400 transition">Home</button>
          <button className="hover:text-cyan-400 transition">Markets</button>
          <button className="hover:text-cyan-400 transition">Portfolio</button>
          <button className="hover:text-cyan-400 transition">About</button>
        </nav>
      </header>

      <main className="flex flex-col items-center p-6">
        <input
          type="text"
          placeholder="Search coin..."
          className="mb-6 p-3 rounded-lg w-80 text-black outline-none focus:ring-2 focus:ring-cyan-400"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {loading ? (
          <p className="text-gray-400 mt-10">Fetching crypto data...</p>
        ) : (
          <table className="w-full max-w-4xl text-left border border-gray-800 rounded-xl overflow-hidden">
            <thead className="bg-gray-900">
              <tr>
                <th className="py-3 px-4">Coin</th>
                <th className="py-3 px-4">Price (INR)</th>
                <th className="py-3 px-4">24h Change</th>
                <th className="py-3 px-4">Market Cap</th>
              </tr>
            </thead>
            <tbody>
              {coins
                .filter((coin) =>
                  coin.name.toLowerCase().includes(search.toLowerCase())
                )
                .map((coin) => (
                  <tr
                    key={coin.id}
                    className="border-t border-gray-800 hover:bg-gray-900 transition"
                  >
                    <td className="py-3 px-4 flex items-center gap-3">
                      <img src={coin.image} alt="" className="w-7 h-7" />
                      {coin.name}
                    </td>
                    <td className="py-3 px-4">
                      ₹{coin.current_price.toLocaleString()}
                    </td>
                    <td
                      className={`py-3 px-4 ${
                        coin.price_change_percentage_24h > 0
                          ? "text-green-400"
                          : "text-red-400"
                      }`}
                    >
                      {coin.price_change_percentage_24h.toFixed(2)}%
                    </td>
                    <td className="py-3 px-4">
                      ₹{coin.market_cap.toLocaleString()}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        )}
      </main>
    </div>
  );
}
