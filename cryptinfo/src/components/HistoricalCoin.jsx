import { useEffect, useState } from "react";
import axios from "axios";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend);

export default function HistoricalCoin() {
  const [topCoins, setTopCoins] = useState(["BTCUSDT", "ETHUSDT", "BNBUSDT"]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [coinName, setCoinName] = useState("");
  const [chartData, setChartData] = useState(null);

  const coinNamesMap = {
    BTCUSDT: "Bitcoin",
    ETHUSDT: "Ethereum",
    BNBUSDT: "BNB",
  };

  // Cada vez que cambie la moneda, pedimos info a Binance
  useEffect(() => {
    const fetchData = async () => {
      const symbol = topCoins[currentIndex];
      setCoinName(coinNamesMap[symbol]);

      try {
        // Binance 24h historical candles
        const url = `https://api.binance.com/api/v3/klines?symbol=${symbol}&interval=1h&limit=24`;
        const res = await axios.get(url);

        // Respuesta: [openTime, open, high, low, close, volume, closeTime, ...]
        const raw = res.data;

        const labels = raw.map((c) =>
          new Date(c[0]).toLocaleTimeString("es-AR", {
            hour: "2-digit",
            minute: "2-digit",
          })
        );

        const prices = raw.map((c) => parseFloat(c[4])); // close price

        setChartData({
          labels,
          datasets: [
            {
              label: "Precio (USD)",
              data: prices,
              borderColor: "#3b82f6",
              backgroundColor: "rgba(59, 130, 246, 0.3)",
              borderWidth: 2,
              pointRadius: 1,
              pointBackgroundColor: "#3b82f6",
              fill: true,
              tension: 0.1,
            },
          ],
        });
      } catch (err) {
        console.log("Error al traer datos de Binance:", err);
      }
    };

    fetchData();
  }, [currentIndex]);

  // Slider
  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? topCoins.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === topCoins.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="p-6 max-w-6xl mx-auto bg-red-500 rounded-xl shadow-md relative">

      {/* Botón anterior */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white text-black px-3 py-2 rounded-lg shadow"
      >
        ◀
      </button>

      {/* Botón siguiente */}
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white text-black px-3 py-2 rounded-lg shadow"
      >
        ▶
      </button>

      <h1 className="text-2xl font-bold text-center mb-2">
        {coinName || "Cargando..."}
      </h1>

      <h2 className="text-xl font-semibold mb-4 text-center">
        Precio por hora (últimas 24 h)
      </h2>

      <div style={{ height: "200px", width: "100%" }}>
        {chartData ? (
          <Line
            data={chartData}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              scales: {
                y: {
                  beginAtZero: false,
                  title: { display: true, text: "Precio (USD)" },
                  ticks: { color: "#1b2463ff" },
                },
                x: {
                  title: { display: true, text: "Hora" },
                  ticks: { color: "#ddd" },
                },
              },
              plugins: {
                legend: { labels: { color: "#512424ff" } },
                tooltip: { enabled: true },
              },
            }}
          />
        ) : (
          <p className="text-center text-gray-200">Cargando datos...</p>
        )}
      </div>
    </div>
  );
}
