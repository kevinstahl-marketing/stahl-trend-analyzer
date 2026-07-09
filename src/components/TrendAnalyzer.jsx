import { useEffect, useState } from "react";

const API_URL =
  "https://stahl-trend-analyzer.vercel.app/api/trends?category=all&geo=US&hours=24&limit=12";

export default function TrendAnalyzer() {
  const [trends, setTrends] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadTrends() {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error(`Failed to load trends: ${response.status}`);
        }

        const data = await response.json();
        setTrends(data.items ?? []);
      } catch (err) {
        console.error("Trend fetch error:", err);
        setError("Could not load trends.");
      } finally {
        setLoading(false);
      }
    }

    loadTrends();
  }, []);

  if (loading) return <div>Loading trends...</div>;
  if (error) return <div>{error}</div>;

  return (
    <section>
      <h2>Trending Now</h2>

      <div>
        {trends.map((trend) => (
          <article key={`${trend.rank}-${trend.keyword}`}>
            <p>#{trend.rank}</p>
            <h3>{trend.keyword}</h3>

            <p>{trend.searchVolume?.toLocaleString()} searches</p>

            {!!trend.categories?.length && (
              <p>{trend.categories.join(", ")}</p>
            )}

            {!!trend.related?.length && (
              <p>Related: {trend.related.join(", ")}</p>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}