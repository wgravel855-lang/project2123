// Category baselines drive realistic, category-aware demo signals.
// Each baseline describes the "typical" economics and market shape of a niche;
// the data provider applies seeded per-product variation on top.

export interface CategoryBaseline {
  key: string;
  label: string;
  priceLow: number;
  priceHigh: number;
  cogsRatio: number; // fraction of selling price
  shipping: number;
  demand: number; // 0-100 base
  competition: number; // 0-100 base (higher = more crowded)
  virality: number; // 0-100 base
  seasonality: number; // 0-100 base
  keywords: string[];
}

export const CATEGORIES: CategoryBaseline[] = [
  {
    key: "beauty",
    label: "Beauty & Skincare",
    priceLow: 14,
    priceHigh: 49,
    cogsRatio: 0.26,
    shipping: 3.2,
    demand: 78,
    competition: 72,
    virality: 80,
    seasonality: 32,
    keywords: ["serum", "skincare", "led mask", "face mask", "led face", "facial", "lip", "gua sha", "roller", "beauty", "lash", "makeup", "hair"],
  },
  {
    key: "fitness",
    label: "Fitness & Wellness",
    priceLow: 19,
    priceHigh: 79,
    cogsRatio: 0.3,
    shipping: 4.5,
    demand: 70,
    competition: 58,
    virality: 66,
    seasonality: 48,
    keywords: ["resistance", "yoga", "massage gun", "posture", "fitness", "workout", "dumbbell", "recovery", "ab roller", "ab wheel", "stretch"],
  },
  {
    key: "pets",
    label: "Pet Products",
    priceLow: 16,
    priceHigh: 55,
    cogsRatio: 0.28,
    shipping: 4.0,
    demand: 64,
    competition: 49,
    virality: 71,
    seasonality: 22,
    keywords: ["dog", "cat", "pet", "puppy", "litter", "leash", "chew", "groom", "aquarium", "fish"],
  },
  {
    key: "home",
    label: "Home & Decor",
    priceLow: 18,
    priceHigh: 72,
    cogsRatio: 0.27,
    shipping: 5.5,
    demand: 66,
    competition: 55,
    virality: 58,
    seasonality: 40,
    keywords: ["lamp", "decor", "organizer", "storage", "rug", "curtain", "wall", "home", "desk", "shelf", "candle"],
  },
  {
    key: "kitchen",
    label: "Kitchen & Gadgets",
    priceLow: 15,
    priceHigh: 59,
    cogsRatio: 0.29,
    shipping: 4.8,
    demand: 73,
    competition: 63,
    virality: 74,
    seasonality: 35,
    keywords: ["blender", "kitchen", "cutter", "coffee", "mug", "bottle", "cookware", "knife", "frother", "press"],
  },
  {
    key: "tech",
    label: "Tech Accessories",
    priceLow: 17,
    priceHigh: 69,
    cogsRatio: 0.32,
    shipping: 3.5,
    demand: 80,
    competition: 76,
    virality: 70,
    seasonality: 38,
    keywords: ["charger", "earbuds", "phone", "cable", "led", "ring light", "tripod", "stand", "tech", "speaker", "watch"],
  },
  {
    key: "baby",
    label: "Baby & Kids",
    priceLow: 16,
    priceHigh: 58,
    cogsRatio: 0.27,
    shipping: 4.2,
    demand: 61,
    competition: 47,
    virality: 60,
    seasonality: 26,
    keywords: ["baby", "kids", "toddler", "nursing", "stroller", "toy", "infant", "child", "learning"],
  },
  {
    key: "outdoor",
    label: "Outdoor & Auto",
    priceLow: 20,
    priceHigh: 89,
    cogsRatio: 0.31,
    shipping: 6.0,
    demand: 58,
    competition: 44,
    virality: 55,
    seasonality: 64,
    keywords: ["car mount", "car seat", "auto", "camping", "tent", "outdoor", "garden", "power tool", "bike", "fishing", "travel"],
  },
  {
    key: "general",
    label: "General Merchandise",
    priceLow: 16,
    priceHigh: 54,
    cogsRatio: 0.3,
    shipping: 4.5,
    demand: 60,
    competition: 56,
    virality: 60,
    seasonality: 40,
    keywords: [],
  },
];

const BY_KEY = new Map(CATEGORIES.map((c) => [c.key, c]));

export function categoryByKey(key: string): CategoryBaseline {
  return BY_KEY.get(key) ?? BY_KEY.get("general")!;
}

export function detectCategory(text: string): CategoryBaseline {
  const t = text.toLowerCase();
  for (const cat of CATEGORIES) {
    if (cat.keywords.some((k) => t.includes(k))) return cat;
  }
  return categoryByKey("general");
}
