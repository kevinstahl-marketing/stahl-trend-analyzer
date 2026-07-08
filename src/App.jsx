import "./style.css";

const trends = [
  { topic: "TikTok Shop", category: "Ecommerce", change: "+18%" },
  { topic: "RGV Events", category: "Local", change: "+11%" },
  { topic: "Shopify SEO", category: "Web", change: "+9%" },
];

export default function App() {
  return (
    <section className="stahl-trends">
      <p className="stahl-eyebrow">Live Trend Watch</p>
      <h2>What people are searching right now</h2>

      <div className="trend-list">
        {trends.map((trend) => (
          <article className="trend-card" key={trend.topic}>
            <span>{trend.category}</span>
            <strong>{trend.topic}</strong>
            <em>{trend.change}</em>
          </article>
        ))}
      </div>
    </section>
  );
}