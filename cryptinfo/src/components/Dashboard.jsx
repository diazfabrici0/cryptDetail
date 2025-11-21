import { useState } from "react"
import SearchBar from "./SearchBar"
import CoinList from "./CoinList";
import CoinCard from "./CoinCard";
import HistoricalCoin from "./HistoricalCoin";

function Dashboard() {
  return (
    <div className="border border-[#1D2C48] bg-[#161D2C] w-full mt-4 p-4 rounded-tr-lg rounded-br-lg">
      <SearchBar />
      <CoinCard />
      <HistoricalCoin />
      <CoinList />
    </div>
  );
}

export default Dashboard