import { useEffect, useMemo, useState } from "react";
import "./TrendPulse.css";

const API_URL =
  "https://stahl-trend-analyzer.vercel.app/api/trends?category=all&geo=US&hours=24&limit=12";

function googleSearchUrl(query) {
  return `https://www.google.com/search?q=${encodeURIComponent(query)}`;
}

export default function TrendPulse() {
  const [trends, setTrends] = useState([]);

  const tickerItems = useMemo(() => [...trends, ...trends], [trends]);

  useEffect(() => {
    async function loadTrends() {
      try {
        const response = await fetch(API_URL);
        const data = await response.json();
        setTrends(data.items ?? []);
      } catch (error) {
        console.error("Trend pulse error:", error);
      }
    }

    loadTrends();
  }, []);

  if (!trends.length) return null;

  return (
    <section className="stahl-pulse" aria-label="Trending searches">
      <div className="stahl-pulse-label">Trending now</div>

      <div className="stahl-pulse-window">
        <div className="stahl-pulse-track">
          {tickerItems.map((trend, index) => (
            <a
              className="stahl-pulse-item"
              href={googleSearchUrl(trend.keyword)}
              target="_blank"
              rel="noopener noreferrer"
              key={`${trend.keyword}-${index}`}
            >
              <span>{String(trend.rank).padStart(2, "0")}</span>
              {trend.keyword}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}