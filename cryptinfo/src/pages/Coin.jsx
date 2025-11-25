import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import Select from "react-select";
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

export default function Coin() {
  const { coinId } = useParams();
  const navigate = useNavigate();

  const [coinData, setCoinData] = useState(null);
  const [chartData, setChartData] = useState(null);
  const [error, setError] = useState(null);
  const [validPairs, setValidPairs] = useState([]);

  const options = [
    { value: "USD", label: "USD" },
    { value: "ARS", label: "ARS" },
    { value: "BRL", label: "BRL" },
    { value: "COP", label: "COP" },
    { value: "MXN", label: "MXN" },
  ];

  // 🟦 Obtener los pares válidos de Binance
  useEffect(() => {
    const loadPairs = async () => {
      const res = await axios.get("https://api.binance.com/api/v3/exchangeInfo");
      const symbols = res.data.symbols.map((s) => s.symbol);
      setValidPairs(symbols);
    };

    loadPairs();
  }, []);

  // 🟩 Manejar cambio de moneda
  const handleCurrencyChange = (selected) => {
    if (!coinData) return;

    const base = coinData.info.baseAsset.toUpperCase();
    const newPair = `${base}${selected.value}`;

    // Verificar si existe en Binance
    if (validPairs.includes(newPair)) {
      navigate(`/coin/${newPair}`);
    } else {
      // fallback seguro (USDT)
      navigate(`/coin/${base}USD`);
    }
  };

  // 🟡 Cargar datos de la moneda
  useEffect(() => {
    if (!coinId) return;

    const fetchData = async () => {
      try {
        const tickerRes = await axios.get(
          `https://api.binance.com/api/v3/ticker/24hr?symbol=${coinId}`
        );

        const infoRes = await axios.get("https://api.binance.com/api/v3/exchangeInfo");
        const symbolInfo = infoRes.data.symbols.find((s) => s.symbol === coinId);

        setCoinData({ ticker: tickerRes.data, info: symbolInfo });
      } catch (err) {
        setError("No se pudo cargar la información de la moneda.");
        console.error(err);
      }
    };

    fetchData();
  }, [coinId]);

  // 📊 Cargar gráfico
  useEffect(() => {
    if (!coinId) return;

    const fetchChart = async () => {
      try {
        const res = await axios.get(
          `https://api.binance.com/api/v3/klines?symbol=${coinId}&interval=1h&limit=24`
        );

        const labels = res.data.map((candle) => {
          const date = new Date(candle[0]);
          return `${date.getHours()}:00`;
        });

        const prices = res.data.map((candle) => Number(candle[4]));

        setChartData({ labels, prices });
      } catch (error) {
        console.error("Error cargando gráfico", error);
      }
    };

    fetchChart();
  }, [coinId]);

  if (error) return <p className="text-red-400">{error}</p>;
  if (!coinData) return <p className="text-gray-300">Cargando...</p>;

  const { ticker, info } = coinData;

  return (
    <div className="p-4">
      <div className="bg-[#1D2C48] rounded-xl border border-[#2C3A5B] text-gray-100 p-4">
        
        {/* SELECT para elegir moneda */}
        <Select 
        defaultValue={"USD"}
        isSearchable={false}
  options={options}
  onChange={handleCurrencyChange}
  styles={{
    control: (base) => ({
      ...base,
      backgroundColor: "#16233A",
      borderColor: "#2C3A5B",
      color: "white",
      width: 150,
    }),
    menu: (base) => ({
      ...base,
      backgroundColor: "#16233A",
      color: "white",
      width: 150,
    }),
    singleValue: (base) => ({
      ...base,
      color: "white",
    }),
    option: (base, state) => ({
      ...base,
      backgroundColor: state.isFocused ? "#223455" : "#16233A",
      color: "white",
      cursor: "pointer",
    }),
    input: (base) => ({
      ...base,
      color: "white",
    }),
    placeholder: (base) => ({
      ...base,
      color: "#bfc4d1",
      
    }),
  }}
/>


        <h1 className="text-xl font-bold mb-2">
          {info?.baseAsset} / {info?.quoteAsset}
        </h1>

        <p className="text-sm mb-1">💰 Precio: ${Number(ticker.lastPrice).toFixed(4)}</p>
        <p className="text-sm mb-1">
          📈 Cambio 24h: {Number(ticker.priceChangePercent).toFixed(2)}%
        </p>
        <p className="text-sm mb-1">
          🧊 Volumen 24h: {Number(ticker.volume).toLocaleString("en-US")}
        </p>
      </div>

      {chartData && (
        <div className="mt-6 bg-[#1D2C48] p-4 rounded-xl border border-[#2C3A5B]">
          <h2 className="text-lg font-semibold mb-3">Gráfico 24h</h2>
          <Line
            data={{
              labels: chartData.labels,
              datasets: [
                {
                  label: `${info?.baseAsset} price`,
                  data: chartData.prices,
                  borderColor: "#4ade80",
                  backgroundColor: "rgba(74, 222, 128, 0.2)",
                  borderWidth: 2,
                  pointRadius: 0,
                  tension: 0.3,
                },
              ],
            }}
          />
        </div>
      )}
    </div>
  );
}
