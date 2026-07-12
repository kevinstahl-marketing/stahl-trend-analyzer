import { useEffect, useMemo, useState } from "react";

const API_URL =
  "https://stahl-trend-analyzer.vercel.app/api/trends?category=all&geo=US&hours=24&limit=13";

function formatVolume(value) {
  if (!value) return "—";
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `${Math.round(value / 1000)}K`;
  return value.toLocaleString();
}

function googleSearchUrl(query) {
  return `https://www.google.com/search?q=${encodeURIComponent(query)}`;
}

function googleNewsUrl(query) {
  return `https://news.google.com/search?q=${encodeURIComponent(
    query
  )}&hl=en-US&gl=US&ceid=US:en`;
}

export default function TrendAnalyzer() {
  const [trends, setTrends] = useState([]);
  const [updatedAt, setUpdatedAt] = useState("");
  const [status, setStatus] = useState("loading");

  const topTrend = trends[0];
  const tickerTrends = useMemo(() => [...trends, ...trends], [trends]);

  useEffect(() => {
    async function loadTrends() {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("Trend request failed");

        const data = await response.json();

        setTrends(data.items ?? []);
        setUpdatedAt(data.updatedAt ?? "");
        setStatus("ready");
      } catch (error) {
        console.error("Trend widget error:", error);
        setStatus("error");
      }
    }

    loadTrends();
  }, []);

  if (status !== "ready") {
    return (
      <section className="stahl-trends">
        <div className="stahl-loading">
          {status === "loading"
            ? "Loading today's trends…"
            : "Couldn't load today's trends."}
        </div>
      </section>
    );
  }

  return (
    <section className="stahl-trends">
      <header className="stahl-header">
        <div>
          <p className="stahl-eyebrow">Today's Top Google Searches</p>
          <h2>Trending Searches</h2>
        </div>

        {updatedAt && (
          <p className="stahl-updated">
            Updated{" "}
            {new Date(updatedAt).toLocaleDateString(undefined, {
              month: "short",
              day: "numeric",
            })}
          </p>
        )}
      </header>

      {topTrend && (
        <a
          className="stahl-feature"
          href={googleSearchUrl(topTrend.keyword)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="stahl-feature-label">Top trend right now</span>
          <strong>{topTrend.keyword}</strong>
          <span>{formatVolume(topTrend.searchVolume)} searches</span>
        </a>
      )}

      <div className="stahl-scroll">
        <div className="stahl-list">
          {trends.map((trend) => (
            <article
              className="stahl-card"
              key={`${trend.rank}-${trend.keyword}`}
            >
              <div className="stahl-rank">
                {String(trend.rank).padStart(2, "0")}
              </div>

              <div className="stahl-content">
                <h3>{trend.keyword}</h3>

                <div className="stahl-meta">
                  {trend.categories?.[0] && (
                    <span className="stahl-category">
                      {trend.categories[0]}
                    </span>
                  )}

                  <span>{formatVolume(trend.searchVolume)} searches</span>
                </div>

                {trend.related?.length > 0 && (
                  <p className="stahl-related">
                    {trend.related.slice(0, 3).join(" • ")}
                  </p>
                )}
              </div>

              <div className="stahl-links">
                <a
                  href={googleSearchUrl(trend.keyword)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Search
                </a>

                <a
                  href={googleNewsUrl(trend.keyword)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  News
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}