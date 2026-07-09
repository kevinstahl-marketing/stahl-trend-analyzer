import { redis } from "../storage/redisClient.js";
import { getTrendingNowCacheKey } from "./trendKeys.js";

const ONE_DAY_SECONDS = 60 * 60 * 24;

export async function findTrendingNow(params = {}) {
  if (!redis) return null;

  const key = getTrendingNowCacheKey(params);
  return await redis.get(key);
}

export async function saveTrendingNow(params = {}, payload) {
  if (!redis) return false;

  const key = getTrendingNowCacheKey(params);

  await redis.set(key, payload, {
    ex: ONE_DAY_SECONDS,
  });

  return true;
}