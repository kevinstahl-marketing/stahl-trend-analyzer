import { useEffect, useMemo, useState } from "react";

const API_URL =
  "https://stahl-trend-analyzer.vercel.app/api/trends?category=all&geo=US&hours=24&limit=10";

function formatVolume(value) {
  if (!value) return "—";

  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
}
function formatKeyword(keyword) {
  return keyword
    .split(" ")
    .map((word) => {
      // Preserve acronyms like AI, SEO, NFL, MLB
      if (word === word.toUpperCase()) return word;

      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(" ");
}
export default function GoogleTrendsDrawer() {
  const [open, setOpen] = useState(false);
  const [trends, setTrends] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    async function loadTrends() {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error(`Trend request failed: ${response.status}`);
        }

        const data = await response.json();

        setTrends(data.items ?? []);
        setStatus("ready");
      } catch (error) {
        console.error("Google trends drawer error:", error);
        setStatus("error");
      }
    }

    loadTrends();
  }, []);

  const repeatedTrends = useMemo(() => {
    if (!trends.length) return [];

    return [...trends, ...trends];
  }, [trends]);

  const hasTrends = trends.length > 0;

  return (
    <section
      className={`google-trends-drawer ${open ? "is-open" : ""}`}
      aria-label="Today's top Google searches"
    >
      <button
        type="button"
        className="google-trends-drawer__trigger"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        aria-controls="google-trends-drawer-content"
        disabled={status === "loading"}
      >
        <div className="google-trends-drawer__intro">
          <div className="google-trends-drawer__source">
            <span className="google-trends-drawer__google-mark">
              <i />
              <i />
              <i />
              <i />
            </span>

            <span>Google Search Trends</span>
          </div>

          <div className="google-trends-drawer__title">
            Today&apos;s Top Google Searches
          </div>

          <div className="google-trends-drawer__description">
            Keep up with what people are searching for.
            <span> Updated Daily.</span>
          </div>
        </div>

        <div
          className="google-trends-drawer__marquee"
          aria-hidden="true"
        >
          <div className="google-trends-drawer__track">
            {status === "loading" && (
              <span className="google-trends-drawer__trend">
                <b>Loading today&apos;s searches…</b>
              </span>
            )}

            {status === "error" && (
              <span className="google-trends-drawer__trend">
                <b>Trends temporarily unavailable</b>
              </span>
            )}

            {repeatedTrends.map((trend, index) => (
              <span
                className="google-trends-drawer__trend"
                key={`${trend.rank}-${trend.keyword}-${index}`}
              >
                <b>{formatKeyword(trend.keyword)}</b>

                {trend.increasePercentage > 0 && (
                  <em>
                    +{trend.increasePercentage.toLocaleString()}%
                  </em>
                )}
              </span>
            ))}
          </div>
        </div>

        <div className="google-trends-drawer__action">
          <span className="google-trends-drawer__status">
            <i />
            {status === "loading"
              ? "Loading"
              : status === "error"
                ? "Offline"
                : "Live"}
          </span>

          <span className="google-trends-drawer__expand">
            {open ? "Close" : "View trends"}

            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M5 7.5 10 12.5 15 7.5" />
            </svg>
          </span>
        </div>
      </button>

      <div
        id="google-trends-drawer-content"
        className="google-trends-drawer__collapse"
      >
        <div className="google-trends-drawer__collapse-inner">
          <div className="google-trends-drawer__panel">
            <div className="google-trends-drawer__panel-header">
              <div>
                <span className="google-trends-drawer__eyebrow">
                  Trending across Google
                </span>

                <h3>What people are searching today</h3>
              </div>

              <a href="/tools">
                Explore the full trend tool
                <span aria-hidden="true">→</span>
              </a>
            </div>

            <div className="google-trends-drawer__list">
              {status === "loading" && (
                <div className="google-trends-drawer__message">
                  Loading today&apos;s Google searches…
                </div>
              )}

              {status === "error" && (
                <div className="google-trends-drawer__message">
                  Today&apos;s trends could not be loaded.
                </div>
              )}

              {hasTrends &&
                trends.map((trend) => (
                  <article
                    className="google-trends-drawer__item"
                    key={`${trend.rank}-${trend.keyword}`}
                  >
                    <span className="google-trends-drawer__rank">
                      {String(trend.rank).padStart(2, "0")}
                    </span>

                    <div className="google-trends-drawer__item-main">
                      {trend.categories?.[0] && (
                        <small>{trend.categories[0]}</small>
                      )}

                      <h4>{formatKeyword(trend.keyword)}</h4>
                    </div>

                    <div className="google-trends-drawer__stats">
                      {trend.increasePercentage > 0 && (
                        <strong>
                          +
                          {trend.increasePercentage.toLocaleString()}
                          %
                        </strong>
                      )}

                      <small>
                        {formatVolume(trend.searchVolume)} searches
                      </small>
                    </div>
                  </article>
                ))}
            </div>

            <div className="google-trends-drawer__footer">
              <span>
                Search interest can change throughout the day.
              </span>

              <a href="/tools">
                View all Google search trends
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}