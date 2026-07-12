import { redis } from "../storage/redisClient.js";
import { getTrendingNowCacheKey } from "./trendKeys.js";

const ONE_DAY_SECONDS = 60 * 60 * 24;

export async function findTrendingNow(params = {}) {
  if (!redis) {
    console.log("⚠️ Redis not configured");
    return null;
  }

  const key = getTrendingNowCacheKey(params);

  const cached = await redis.get(key);

  if (cached) {
    console.log("✅ CACHE HIT:", key);
  } else {
    console.log("❌ CACHE MISS:", key);
  }

  return cached;
}

export async function saveTrendingNow(params = {}, payload) {
  if (!redis) {
    console.log("⚠️ Redis not configured");
    return false;
  }

  const key = getTrendingNowCacheKey(params);

  await redis.set(key, payload, {
    ex: ONE_DAY_SECONDS,
  });

  console.log("💾 CACHE WRITE:", key);

  return true;
}