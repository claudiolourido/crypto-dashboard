import React from "react";
import { motion } from "framer-motion";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function ChartPanel({ coin }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      className="chart-panel"
      key={coin.id}
      style={{ height: "300px", width: "100%" }}
    >
      <Line
        key={coin.id}
        data={{
          labels: coin.sparkline_in_7d.price.map((_, i) => i),
          datasets: [
            {
              label: "Price USD",
              data: coin.sparkline_in_7d.price,
              borderColor: "#2563eb",
              backgroundColor: "rgba(37, 99, 235, 0.2)",
              tension: 0.3,
              pointRadius: 2,
              pointHoverRadius: 4,
              pointBackgroundColor: "#2563eb",
              fill: true,
            },
          ],
        }}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          animation: { duration: 1000, easing: "easeOutQuart" },
          scales: {
            x: { type: "category", ticks: { color: "#000" } },
            y: { ticks: { color: "#000" } },
          },
        }}
      />
    </motion.div>
  );
}
