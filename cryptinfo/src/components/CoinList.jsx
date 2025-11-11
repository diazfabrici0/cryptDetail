import { useState, useEffect, use } from "react";
import axios from "axios";

export default function CoinList() {
    const[coins, setCoins] = useState([])

    const url = 'https://api.coinpaprika.com/v1/tickers';
    const options = {method: 'GET', body: undefined};

    useEffect(() => {
        const handleGetCoins = async (e) => {
            try {
                const response = await axios.get(url, options);
                //const data = await response.json();
                console.log(response);
                setCoins(response.data.slice(0,20));
            } catch (error) {
                console.error(error);
            }
        };
        handleGetCoins();
    }, []);
    

return (
    <div style={{ padding: "1rem" }}>
      <h2>Top 20 Coins</h2>

      <table
        border="1"
        cellPadding="8"
        style={{ borderCollapse: "collapse", width: "100%", textAlign: "left" }}
      >
        <thead>
          <tr>
            <th>#</th>
            <th>Nombre</th>
            <th>Precio (USD)</th>
            <th>24h %</th>
            <th>Market Cap (USD)</th>
          </tr>
        </thead>
        <tbody>
          {coins.map((coin, index) => (
            <tr key={coin.id}>
              <td>{coin.rank || index + 1}</td>
              <td>{coin.name}</td>
              <td>${coin.quotes.USD.price.toFixed(2)}</td>
              <td
                style={{
                  color:
                    coin.quotes.USD.percent_change_24h > 0 ? "green" : "red",
                }}
              >
                {coin.quotes.USD.percent_change_24h.toFixed(2)}%
              </td>
              <td>${coin.quotes.USD.market_cap.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

