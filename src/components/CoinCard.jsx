import React, { useContext, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp, ArrowDown } from "lucide-react";
import ChartPanel from "./ChartPanel";
import { ThemeContext } from "../context/ThemeContext";

export default function CoinCard({ coin, rank }) {
  const [expanded, setExpanded] = useState(false);
  const { darkMode } = useContext(ThemeContext);

  const gradient =
    rank === 1
      ? "linear-gradient(135deg, #f59e0b, #fbbf24)"
      : rank === 2
      ? "linear-gradient(135deg, #60a5fa, #3b82f6)"
      : rank === 3
      ? "linear-gradient(135deg, #34d399, #10b981)"
      : darkMode
      ? "#1f2937"
      : "#ffffff";

  return (
    <motion.div
      layout
      className={`coin-card ${darkMode ? "dark" : ""}`}
      style={{ background: gradient }}
      onClick={() => setExpanded((prev) => !prev)}
      whileHover={{ scale: 1.05 }}
    >
      <div className="coin-header">
        <img src={coin.image} alt={coin.name} width={32} height={32} />
        <span className="coin-name">{coin.name}</span>
        {rank <= 3 && <span className="badge">#{rank}</span>}
      </div>
      <div className="coin-price">${coin.current_price.toLocaleString()}</div>
      <div className={`coin-change ${coin.price_change_percentage_24h >= 0 ? "up" : "down"}`}>
        {coin.price_change_percentage_24h.toFixed(2)}%
        {coin.price_change_percentage_24h >= 0 ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
      </div>

      <AnimatePresence>
        {expanded && <ChartPanel coin={coin} />}
      </AnimatePresence>
    </motion.div>
  );
}
