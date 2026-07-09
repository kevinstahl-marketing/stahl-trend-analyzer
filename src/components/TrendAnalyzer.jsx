import { useEffect, useState } from "react";

const API_URL =
  "https://stahl-trend-analyzer.vercel.app/api/trends?category=all&geo=US&hours=24&limit=12";

function formatVolume(value) {
  if (!value) return "—";

  if (value >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(1)}M`;
  }

  if (value >= 1_000) {
    return `${Math.round(value / 1000)}K`;
  }

  return value.toLocaleString();
}

export default function TrendAnalyzer() {
  const [trends, setTrends] = useState([]);
  const [updatedAt, setUpdatedAt] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(API_URL);

        if (!res.ok) {
          throw new Error();
        }

        const data = await res.json();

        setTrends(data.items ?? []);
        setUpdatedAt(data.updatedAt);
      } catch (err) {
        console.error(err);
        setError("Couldn't load today's trends.");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  if (loading) {
    return (
      <section className="stahl-trends">
        <div className="stahl-loading">Loading today's trends…</div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="stahl-trends">
        <div className="stahl-loading">{error}</div>
      </section>
    );
  }

  return (
    <section className="stahl-trends">
      <header className="stahl-header">
        <div>
          <p className="stahl-eyebrow">Google Trends</p>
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
              {trend.trendLink && (
                <a
                  href={trend.trendLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Trends
                </a>
              )}

              {trend.newsLink && (
                <a
                  href={trend.newsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  News
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}