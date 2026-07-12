import { getTrendingNow } from "../src/services/trends/trendService.js";
import { getTrendCategoryId } from "../src/constants/trendCategories.js";

export default async function handler(req, res) {
  res.setHeader(
    "Access-Control-Allow-Origin",
    "https://www.thestahlmarketing.com"
  );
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
      categoryId,
    } = req.query;

    const normalizedCategory = String(category).toLowerCase();

    /*
     * Allow a raw categoryId for testing or special cases.
     * Otherwise, resolve the friendly category name from our map.
     */
    const resolvedCategoryId =
      categoryId !== undefined
        ? Number(categoryId)
        : getTrendCategoryId(normalizedCategory);

    const data = await getTrendingNow({
      apiKey: process.env.SERPAPI_API_KEY,
      geo,
      category: normalizedCategory,
      hours,
      limit: Number(limit),
      categoryId: resolvedCategoryId,
    });

    return res.status(200).json(data);
  } catch (error) {
    console.error("Trends API error:", error);

    return res.status(500).json({
      error: "Failed to load trends",
    });
  }
}