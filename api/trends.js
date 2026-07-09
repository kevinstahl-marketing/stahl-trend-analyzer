import { getTrendCategoryId } from "../src/constants/trendCategories.js";
import { fetchSerpApiTrends } from "../src/services/serpapi/trends.js";

export default async function handler(req, res) {
  res.setHeader(
    "Access-Control-Allow-Origin",
    "https://www.thestahlmarketing.com",
  );
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  const apiKey = process.env.SERPAPI_API_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: "Missing SERPAPI_API_KEY" });
  }

  const geo = req.query.geo || "US";
  const category = req.query.category || "all";
  const hours = req.query.hours || "24";
  const limit = Number(req.query.limit || 12);

  const categoryId = getTrendCategoryId(category);

  try {
    const items = await fetchSerpApiTrends({
      apiKey,
      geo,
      hours,
      categoryId,
      limit,
    });

    res.setHeader("Cache-Control", "s-maxage=900, stale-while-revalidate=3600");

    return res.status(200).json({
      source: "serpapi-google-trends-trending-now",
      geo,
      category,
      hours,
      limit,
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
