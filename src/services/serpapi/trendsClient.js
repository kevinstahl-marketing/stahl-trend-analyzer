function transformTrend(item, index) {
  return {
    rank: index + 1,
    keyword: item.query,
    active: item.active,
    searchVolume: item.search_volume,
    increasePercentage: item.increase_percentage,
    categories: item.categories?.map((cat) => cat.name) ?? [],
    related: item.trend_breakdown?.slice(0, 6) ?? [],
    trendLink: item.serpapi_google_trends_link,
    newsLink: item.serpapi_news_link,
  };
}

export async function fetchTrendingNowFromSerpApi({
  apiKey,
  geo = "US",
  hours = "24",
  categoryId = null,
  limit = 12,
}) {
  if (!apiKey) {
    throw new Error("Missing SerpAPI key");
  }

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

  const response = await fetch(`https://serpapi.com/search.json?${params}`);

  if (!response.ok) {
    throw new Error(`SerpAPI failed: ${response.status}`);
  }

  const data = await response.json();

  return (data.trending_searches ?? [])
    .slice(0, limit)
    .map(transformTrend);
}