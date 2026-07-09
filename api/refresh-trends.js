import { refreshTrendingNow } from "../src/services/trends/trendService.js";

export default async function handler(req, res) {
  console.log("SERPAPI:", process.env.SERPAPI_API_KEY);
  console.log(
    "Keys:",
    Object.keys(process.env).filter((k) => k.includes("SERP")),
  );
  try {
    const data = await refreshTrendingNow({
      apiKey: process.env.SERPAPI_API_KEY,
      geo: "US",
      category: "all",
      hours: "24",
      limit: 12,
    });

    res.status(200).json({
      success: true,
      refreshedAt: data.updatedAt,
      count: data.items.length,
    });
  } catch (error) {
    console.error("Refresh trends cron error:", error);

    res.status(500).json({
      success: false,
      error: "Failed to refresh trends",
    });
  }
}
