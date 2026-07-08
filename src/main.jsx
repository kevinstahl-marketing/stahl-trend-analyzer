import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

function mountTrendWidget() {
  const container = document.getElementById("stahl-trend-widget");

  if (!container) {
    console.warn("Stahl Trend Widget: #stahl-trend-widget not found");
    return;
  }

  createRoot(container).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}

mountTrendWidget();