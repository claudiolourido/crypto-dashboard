import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { ArrowUp, ArrowDown } from "lucide-react";

export default function TrendingBar({ coins }) {
  const { darkMode } = useContext(ThemeContext);

  const top3 = coins.slice(0, 3);

  return (
    <div className={`trending-bar ${darkMode ? "dark" : ""}`}>
      {top3.map((coin) => (
        <div key={coin.id} className="trending-coin">
          <img src={coin.image} alt={coin.name} width={24} height={24} />
          <span>{coin.name}</span>
          <span className={`change ${coin.price_change_percentage_24h >= 0 ? "up" : "down"}`}>
            {coin.price_change_percentage_24h.toFixed(2)}%
            {coin.price_change_percentage_24h >= 0 ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
          </span>
        </div>
      ))}
    </div>
  );
}
