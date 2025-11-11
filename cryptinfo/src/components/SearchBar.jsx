import { useState } from "react";
import axios from "axios";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [selectedCoin, setSelectedCoin] = useState(null);

  const handleSearch = async (e) => {
    const value = e.target.value;
    setQuery(value);

    if (value.length > 1) {
      try {
        const res = await axios.get("https://api.coinpaprika.com/v1/search", {
          params: { q: value },
        });
        setResults(res.data.currencies.slice(0, 5));
      } catch (error) {
        console.error("Error fetching search results:", error);
      }
    } else {
      setResults([]);
    }
  };

  const handleKeyDown = async (e) => {
    if (e.key === "Enter" && query.trim() !== "") {
      try {
        // Buscamos primero para obtener el ID exacto
        const res = await axios.get("https://api.coinpaprika.com/v1/search", {
          params: { q: query },
        });

        if (res.data.currencies && res.data.currencies.length > 0) {
          const coinId = res.data.currencies[0].id;

          // Traemos detalles completos
          const detailRes = await axios.get(
            `https://api.coinpaprika.com/v1/coins/${coinId}`
          );

          const tickerRes = await axios.get(
            `https://api.coinpaprika.com/v1/tickers/${coinId}`
          );

          setSelectedCoin({
            ...detailRes.data,
            ...tickerRes.data,
          });

          setResults([]);
        }
      } catch (error) {
        console.error("Error fetching coin details:", error);
      }
    }
  };

    const handleSelect = async (coin) => {
    try {
      const detailRes = await axios.get(
        `https://api.coinpaprika.com/v1/coins/${coin.id}`
      );

      const tickerRes = await axios.get(
        `https://api.coinpaprika.com/v1/tickers/${coin.id}`
      );

      setSelectedCoin({
        ...detailRes.data,
        ...tickerRes.data,
      });
      setQuery("");
      setResults([]);
    } catch (error) {
      console.error("Error fetching selected coin:", error);
    }
  };

 return (
    <div className="relative w-full max-w-md">
      {/* Input de búsqueda */}
      <div className="flex items-center bg-[#1D2C48] text-gray-200 rounded-xl px-3 py-2 focus-within:ring-2 focus-within:ring-blue-500 transition">
        <input
          type="text"
          value={query}
          onChange={handleSearch}
          onKeyDown={handleKeyDown}
          placeholder="Search coin..."
          className="bg-transparent outline-none w-full text-sm placeholder-gray-400"
        />
      </div>

      {/* Resultados autocompletado */}
      {results.length > 0 && (
        <ul className="absolute mt-2 w-full bg-[#161D2C] rounded-xl shadow-lg border border-[#1D2C48] z-10">
          {results.map((coin) => (
            <li
              key={coin.id}
              className="px-4 py-2 hover:bg-[#1D2C48] cursor-pointer flex justify-between"
              onClick={() => handleSelect(coin)}
            >
              <span>{coin.name}</span>
              <span className="text-gray-400 text-sm">{coin.symbol}</span>
            </li>
          ))}
        </ul>
      )}

      {/* 📊 Card con datos de la moneda */}
      {selectedCoin && (
        <div className="mt-4 p-4 bg-[#1D2C48] rounded-xl border border-[#2C3A5B] text-gray-100">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">{selectedCoin.name}</h2>
            <span className="text-sm text-gray-400">
              {selectedCoin.symbol?.toUpperCase()}
            </span>
          </div>
          <p className="text-sm mt-1 text-gray-400">
            Rank #{selectedCoin.rank}
          </p>
          <p className="text-sm mt-2">
            💰 Price: ${selectedCoin.quotes?.USD?.price.toFixed(2)}
          </p>
          <p className="text-sm">
            📈 24h Change:{" "}
            {selectedCoin.quotes?.USD?.percent_change_24h.toFixed(2)}%
          </p>
          <p className="text-sm">
            🏦 Market Cap: $
            {selectedCoin.quotes?.USD?.market_cap.toLocaleString("en-US")}
          </p>
        </div>
      )}
    </div>
  );
}
