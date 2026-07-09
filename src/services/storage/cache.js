import { Redis } from "@upstash/redis";

const hasRedis =
  process.env.UPSTASH_REDIS_REST_URL &&
  process.env.UPSTASH_REDIS_REST_TOKEN;

export const redis = hasRedis
  ? new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL,
      token: process.env.UPSTASH_REDIS_REST_TOKEN,
    })
  : null;

export async function getCache(key) {
  if (!redis) return null;

  try {
    return await redis.get(key);
  } catch (error) {
    console.error("Redis get failed:", error);
    return null;
  }
}

export async function setCache(key, value, seconds) {
  if (!redis) return false;

  try {
    await redis.set(key, value, { ex: seconds });
    return true;
  } catch (error) {
    console.error("Redis set failed:", error);
    return false;
  }
}