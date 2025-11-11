import axios from "axios";
import { useState, useEffect } from "react";

export default function CoinCard(){
    const [coin, setCoin] = useState(null);

    const url = 'https://api.coinpaprika.com/v1/tickers';
    const options = {method: 'GET', body: undefined};

    useEffect(() => {
        const handleGetCoins = async (e) => {
            try {
                const response = await axios.get(url, options);
                //const data = await response.json();
                console.log(response);
                setCoin(response.data.slice(0,3));
            } catch (error) {
                console.error(error);
            }
        };
        handleGetCoins();
    }, []);

    return (
        <div className="grid grid-cols-3 gap-4">
            {coin && coin.map((c) => (
                    <div className="border" key={c.id}>
                        <h3>{c.name} ({c.symbol})</h3>
                        <p>Price: ${c.quotes.USD.price.toFixed(2)}</p>
                        <p>Market Cap: ${c.quotes.USD.market_cap.toLocaleString()}</p>
                    </div>

            ))}
        </div>
    );
}