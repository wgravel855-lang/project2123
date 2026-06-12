import { categoryByKey, detectCategory, type CategoryBaseline } from "../catalog";
import type { InputType, ProductSignals } from "../types";
import { clamp, hashString, round, seededRng } from "../utils";

export interface ResolvedInput {
  query: string;
  displayName: string;
  inputType: InputType;
  marketplace?: string;
  category: CategoryBaseline;
}

const MARKETPLACES: Record<string, string> = {
  "amazon.": "Amazon",
  "aliexpress.": "AliExpress",
  "tiktok.": "TikTok Shop",
  "etsy.": "Etsy",
  "ebay.": "eBay",
  "myshopify.": "Shopify",
};

function titleCase(s: string): string {
  return s.replace(/\b\w/g, (m) => m.toUpperCase());
}

/** Figure out whether the user gave a product name, product URL, or store URL. */
export function resolveInput(raw: string): ResolvedInput {
  const query = raw.trim();
  const lower = query.toLowerCase();
  const isUrl = /^https?:\/\//.test(lower) || /\.[a-z]{2,}(\/|$)/.test(lower);

  if (isUrl) {
    let domain = lower.replace(/^https?:\/\//, "").split("/")[0];
    domain = domain.replace(/^www\./, "");
    const marketplace = Object.entries(MARKETPLACES).find(([k]) => domain.includes(k))?.[1];
    const hasPath = /\/[a-z0-9]/i.test(lower.replace(/^https?:\/\//, "").replace(domain, ""));
    const isStore = !hasPath || domain.includes("myshopify.") || (!marketplace && !hasPath);
    const slug = lower.split("/").filter(Boolean).pop() || domain;
    const guessName = titleCase(slug.replace(/[-_]/g, " ").replace(/\.[a-z]+$/, "").slice(0, 48));

    if (isStore && !marketplace) {
      return {
        query,
        displayName: domain,
        inputType: "store_url",
        category: categoryByKey("general"),
      };
    }
    return {
      query,
      displayName: guessName || domain,
      inputType: "product_url",
      marketplace,
      category: detectCategory(guessName + " " + domain),
    };
  }

  return {
    query,
    displayName: titleCase(query),
    inputType: "name",
    category: detectCategory(query),
  };
}

/**
 * Produce market signals for a product.
 *
 * DEMO MODE (default): deterministic, category-aware signals seeded from the
 * input string — same input always yields the same realistic numbers.
 *
 * PRODUCTION: replace the body below with calls to your real providers
 * (Google Trends, marketplace sales estimators, ad-intelligence APIs) using
 * DATA_PROVIDER_API_KEY. Keep the return shape identical and the rest of the
 * app — scoring, UI, AI narrative — keeps working unchanged.
 */
export function getProductSignals(input: ResolvedInput): ProductSignals {
  // if (process.env.DATA_PROVIDER_API_KEY) return await fetchRealSignals(input);

  const c = input.category;
  const seed = hashString(input.displayName.toLowerCase() + "|" + c.key);
  const rng = seededRng(seed);
  const vary = (base: number, spread: number) => clamp(base + (rng() - 0.5) * 2 * spread);

  const price = round(c.priceLow + rng() * (c.priceHigh - c.priceLow), 2);
  const cogs = round(price * (c.cogsRatio + (rng() - 0.5) * 0.06), 2);
  const shipping = round(c.shipping * (0.8 + rng() * 0.5), 2);

  const demandBase = vary(c.demand, 16);
  const compBase = vary(c.competition, 16);
  const viralBase = vary(c.virality, 18);

  const searchVolume = Math.round(800 + (demandBase / 100) ** 1.6 * 180_000 * (0.5 + rng()));
  const searchGrowth = round((viralBase - 45) * 1.4 + (rng() - 0.4) * 40, 1);
  const socialMentionsGrowth = round(Math.max(-15, (viralBase - 40) * 4 + (rng() - 0.4) * 90), 1);

  return {
    searchVolume,
    searchGrowth,
    buyerIntent: round(vary(demandBase, 12)),
    socialMentionsGrowth,
    viralityIndex: round(viralBase),
    seasonality: round(vary(c.seasonality, 14)),
    competingStores: Math.round(8 + (compBase / 100) ** 2 * 3800 * (0.4 + rng())),
    adSaturation: round(vary(compBase, 14)),
    reviewDepth: Math.round(20 + (compBase / 100) ** 2.2 * 24_000 * (0.3 + rng())),
    sellingPrice: price,
    cogs,
    shipping,
    adCostPerOrder: round(price * (0.18 + rng() * 0.22), 2),
  };
}

/** 12 weeks of normalized interest for sparklines, trending per the signals. */
export function buildTrendSeries(input: ResolvedInput, growth: number): number[] {
  const rng = seededRng(hashString("trend|" + input.displayName));
  const drift = growth / 100 / 11;
  let v = 0.45 + rng() * 0.2;
  const out: number[] = [];
  for (let i = 0; i < 12; i++) {
    v = clamp((v + drift + (rng() - 0.5) * 0.08) * 100, 4, 100) / 100;
    out.push(round(v * 100));
  }
  return out;
}
