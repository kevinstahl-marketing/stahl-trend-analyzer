export function getTrendingNowCacheKey({
  geo = "US",
  category = "all",
  categoryId = null,
  hours = "24",
  limit = 12,
}) {
  const categoryPart = categoryId ?? category;

  return `trends:trending-now:${geo}:${categoryPart}:${hours}:${limit}`;
}