import React from "react";
import { createRoot } from "react-dom/client";
import TrendAnalyzer from "../../components/TrendAnalyzer";
import "../../TrendAnalyzer.css";

const el = document.getElementById("stahl-trend-widget");

if (el) {
  createRoot(el).render(<TrendAnalyzer />);
} else {
  console.warn("Stahl Trend Widget: #stahl-trend-widget not found");
}