export const TREND_CATEGORY_MAP = {
  all: null,
  autos: 1,
  beauty: 2,
  business: 3,
  entertainment: 4,
  games: 6,
  health: 7,
  hobbies: 8,
  law: 10,
  science: 15,
  shopping: 16,
  sports: 17,
  tech: 18,
  travel: 19,
};

export function getTrendCategoryId(category = "all") {
  return TREND_CATEGORY_MAP[category] ?? null;
}