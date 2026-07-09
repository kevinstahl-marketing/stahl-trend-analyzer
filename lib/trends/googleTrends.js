import { normalizeTrend } from "./normalize.js";

export async function fetchTrendingSearches({
  apiKey,
  geo = "US",
  hours = "24",
  categoryId = null,
  limit = 12,
}) {
  const params = new URLSearchParams({
    engine: "google_trends_trending_now",
    geo,
    hours,
    only_active: "true",
    api_key: apiKey,
  });

  if (categoryId !== null) {
    params.set("category_id", String(categoryId));
  }

  const response = await fetch(
    `https://serpapi.com/search.json?${params}`
  );

  if (!response.ok) {
    throw new Error(`SerpApi failed: ${response.status}`);
  }

  const data = await response.json();

  return (data.trending_searches ?? [])
    .slice(0, limit)
    .map(normalizeTrend);
}