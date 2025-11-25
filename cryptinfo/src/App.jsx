import { Routes } from "react-router-dom";
import { Route } from "react-router-dom";
import HomePage from "./pages/homePage";
import SettingsPage from "./pages/settingsPage";
import Coin from "./pages/Coin";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/settings" element={<SettingsPage />} />
      <Route path="/coin/:coinId" element={<Coin />} />
    </Routes>
  )
}

export default App;