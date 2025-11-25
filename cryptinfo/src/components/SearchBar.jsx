import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const navigate = useNavigate();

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
        console.error("Error searching coins", error);
      }
    } else {
      setResults([]);
    }
  };

  const handleSelect = (coin) => {
    const symbol = coin.symbol.toUpperCase();

    if (symbol === "USDT") {
      // Par más líquido que existe realmente
      navigate("/coin/USDTUSD");
    } else {
      navigate(`/coin/${symbol}USDT`);
    }

    setQuery("");
    setResults([]);
  };

 return (
    <div className="relative w-full max-w-md">
      {/* Input */}
      <div className="flex items-center bg-[#1D2C48] text-gray-200 rounded-xl px-3 py-2">
        <input
          type="text"
          value={query}
          onChange={handleSearch}
          placeholder="Search coin..."
          className="bg-transparent outline-none w-full text-sm placeholder-gray-400"
        />
      </div>

      {/* Sugerencias */}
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
    </div>
  );
}
