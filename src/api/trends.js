const CATEGORY_MAP = {
  all: null,
  autos: 1,
  beauty: 2,
  business: 3,
  entertainment: 4,
  games: 6,
  health: 7,
  hobbies: 8,
  law: 10,
  science: 15,
  shopping: 16,
  sports: 17,
  tech: 18,
  travel: 19,
};

export default async function handler(req, res) {
  const apiKey = process.env.SERPAPI_API_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: "Missing SERPAPI_API_KEY" });
  }

  const geo = req.query.geo || "US";
  const category = req.query.category || "all";
  const hours = req.query.hours || "24";

  const params = new URLSearchParams({
    engine: "google_trends_trending_now",
    geo,
    hours,
    only_active: "true",
    api_key: apiKey,
  });

  const categoryId = CATEGORY_MAP[category];

  if (categoryId) {
    params.set("category_id", String(categoryId));
  }

  try {
    const response = await fetch(`https://serpapi.com/search.json?${params}`);

    if (!response.ok) {
      throw new Error(`SerpApi failed: ${response.status}`);
    }

    const data = await response.json();

    const items = (data.trending_searches || []).slice(0, 12).map((item, index) => ({
      rank: index + 1,
      keyword: item.query,
      active: item.active,
      searchVolume: item.search_volume,
      increasePercentage: item.increase_percentage,
      categories: item.categories?.map((cat) => cat.name) || [],
      related: item.trend_breakdown?.slice(0, 6) || [],
      trendLink: item.serpapi_google_trends_link,
      newsLink: item.serpapi_news_link,
    }));

    res.setHeader("Cache-Control", "s-maxage=900, stale-while-revalidate=3600");

    return res.status(200).json({
      source: "serpapi-google-trends-trending-now",
      geo,
      category,
      hours,
      updatedAt: new Date().toISOString(),
      items,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error: "Failed to load trends",
    });
  }
}