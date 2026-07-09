import { getTrendingNow } from "../src/services/trends/trendService.js";

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "https://www.thestahlmarketing.com");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  try {
    const {
      geo = "US",
      category = "all",
      hours = "24",
      limit = "12",
      categoryId = null,
    } = req.query;

    const data = await getTrendingNow({
      apiKey: process.env.SERPAPI_API_KEY,
      geo,
      category,
      hours,
      limit: Number(limit),
      categoryId: categoryId !== null ? Number(categoryId) : null,
    });

    res.status(200).json(data);
  } catch (error) {
    console.error("Trends API error:", error);

    res.status(500).json({
      error: "Failed to load trends",
    });
  }
}