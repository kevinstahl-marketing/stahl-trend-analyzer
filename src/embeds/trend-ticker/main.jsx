import React from "react";
import { createRoot } from "react-dom/client";
import TrendTickerShowcase from "./TrendTicker";
import "./trend-ticker.css";

function mountTrendTickerShowcase() {
  const rootElement = document.getElementById("stahl-trend-ticker");

  if (!rootElement) {
    console.warn("Stahl Trend Ticker: #stahl-trend-ticker not found");
    return;
  }

  createRoot(rootElement).render(
    <React.StrictMode>
      <TrendTickerShowcase />
    </React.StrictMode>
  );
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", mountTrendTickerShowcase);
} else {
  mountTrendTickerShowcase();
}