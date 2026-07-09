import { fetchTrendingNowFromSerpApi } from "../serpapi/trendsClient.js";
import {
  findTrendingNow,
  saveTrendingNow,
} from "./trendRepository.js";

export async function getTrendingNow({
  apiKey,
  geo = "US",
  category = "all",
  categoryId = null,
  hours = "24",
  limit = 12,
}) {
  const params = {
    geo,
    category,
    categoryId,
    hours,
    limit,
  };

  const cached = await findTrendingNow(params);

  if (cached) {
    return {
      ...cached,
      cached: true,
      source: "redis-cache",
    };
  }

  const items = await fetchTrendingNowFromSerpApi({
    apiKey,
    geo,
    hours,
    categoryId,
    limit,
  });

  const payload = {
    source: "serpapi-google-trends-trending-now",
    geo,
    category,
    categoryId,
    hours,
    limit,
    cached: false,
    updatedAt: new Date().toISOString(),
    items,
  };

  await saveTrendingNow(params, payload);

  return payload;
}

export async function refreshTrendingNow({
  apiKey,
  geo = "US",
  category = "all",
  categoryId = null,
  hours = "24",
  limit = 12,
}) {
  const params = {
    geo,
    category,
    categoryId,
    hours,
    limit,
  };

  const items = await fetchTrendingNowFromSerpApi({
    apiKey,
    geo,
    hours,
    categoryId,
    limit,
  });

  const payload = {
    source: "serpapi-google-trends-trending-now",
    geo,
    category,
    categoryId,
    hours,
    limit,
    cached: false,
    updatedAt: new Date().toISOString(),
    items,
  };

  await saveTrendingNow(params, payload);

  return payload;
}