import React, { useContext, useState } from "react";
import "./App.css";
import { motion, AnimatePresence } from "framer-motion";
import { ThemeProvider, ThemeContext } from "./context/ThemeContext";
import { useCryptoData } from "./hooks/useCryptoData";
import CoinCard from "./components/CoinCard";
import ThemeToggle from "./components/ThemeToggle";
import TrendingBar from "./components/TrendingBar";

function AppContent() {
  const { coins, loading } = useCryptoData();
  const { darkMode } = useContext(ThemeContext);
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState("market_cap");

  const filteredCoins = coins
    .filter((coin) => coin.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => (b[sortField] || 0) - (a[sortField] || 0));

  return (
    <div className={`crypto-app ${darkMode ? "dark" : ""}`}>
      <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="title">
        📈 Crypto Dashboard
      </motion.h1>

      <div className="top-controls">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search coin..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="sort-buttons">
          <button onClick={() => setSortField("market_cap")}>Sort by Market Cap</button>
          <button onClick={() => setSortField("current_price")}>Sort by Price</button>
        </div>

        <ThemeToggle />
      </div>

      {loading ? (
        <p className="loading">Loading coins...</p>
      ) : (
        <>
          <TrendingBar coins={filteredCoins} />
          <motion.div layout className="coin-list">
            <AnimatePresence>
              {filteredCoins.map((coin, index) => (
                <CoinCard key={coin.id} coin={coin} rank={index + 1} />
              ))}
            </AnimatePresence>
          </motion.div>
        </>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
