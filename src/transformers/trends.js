export function transformTrend(item, index) {
  return {
    rank: index + 1,
    keyword: item.query,
    active: item.active,
    searchVolume: item.search_volume,
    increasePercentage: item.increase_percentage,
    categories: item.categories?.map(cat => cat.name) ?? [],
    related: item.trend_breakdown?.slice(0, 6) ?? [],
    trendLink: item.serpapi_google_trends_link,
    newsLink: item.serpapi_news_link,
  };
}