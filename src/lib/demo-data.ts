import { analyzeProduct } from "./analyze";
import type { AnalyzedProduct, CompetitorReport } from "./types";
import { hashString, round, seededRng } from "./utils";

// A curated seed list of real-feeling product ideas across niches. Each is run
// through the exact same scoring pipeline the Analyzer uses, so the feed is
// internally consistent with everything else in the app.
const SEED_PRODUCTS = [
  "Portable Blender",
  "LED Face Mask",
  "Posture Corrector Brace",
  "Magnetic Eyelashes Kit",
  "Dog Paw Cleaner Cup",
  "Sunset Projection Lamp",
  "Electric Milk Frother",
  "Mini Phone Tripod Stand",
  "Gua Sha Facial Roller",
  "Resistance Bands Set",
  "Cat Self-Groomer Brush",
  "Acrylic Desk Organizer",
  "Collapsible Water Bottle",
  "Car Headrest Phone Mount",
  "Heatless Hair Curler",
  "Smart Posture Pet Feeder",
  "Foldable Laptop Stand",
  "Vegetable Chopper Pro",
  "Scalp Massager Shampoo Brush",
  "Wireless Charging Pad 3-in-1",
  "Baby Silicone Bib Set",
  "Anti-Snore Nasal Strips",
  "Mini Skincare Fridge",
  "Magnetic Curtain Tie Set",
];

let cached: AnalyzedProduct[] | null = null;

/** The Opportunity Finder feed: scored, sorted, deterministic. */
export function getOpportunityFeed(): AnalyzedProduct[] {
  if (cached) return cached;
  cached = SEED_PRODUCTS.map((p) => analyzeProduct(p)).sort(
    (a, b) => b.scores.opportunity - a.scores.opportunity
  );
  return cached;
}

export function getDashboardStats() {
  const feed = getOpportunityFeed();
  const strong = feed.filter((f) => f.scores.opportunity >= 64).length;
  const avg = round(feed.reduce((s, f) => s + f.scores.opportunity, 0) / feed.length);
  return {
    analyzed: 1240 + feed.length,
    opportunities: strong,
    competitorScans: 38,
    trendAlerts: 6,
    saved: 9,
    avgScore: avg,
    feed,
  };
}

// --- Competitor scanner (demo) -------------------------------------------------

const STORE_CATEGORIES = ["Apparel", "Beauty", "Home", "Gadgets", "Fitness", "Pets", "Accessories"];

export function generateCompetitorReport(rawUrl: string): CompetitorReport {
  let domain = rawUrl.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").split("/")[0];
  if (!domain) domain = "competitor-store.com";
  const storeName = domain
    .replace(/\.(com|co|io|net|shop|store|myshopify)\b.*$/i, "")
    .replace(/[-.]/g, " ")
    .replace(/\b\w/g, (m) => m.toUpperCase());

  const rng = seededRng(hashString("store|" + domain));
  const productCount = Math.round(35 + rng() * 320);
  const avgPrice = round(22 + rng() * 58, 2);
  const estMonthlyOrders = Math.round(400 + rng() * 9000);
  const estMonthlyRevenue = round(estMonthlyOrders * avgPrice, 0);

  const shares = [0.42, 0.27, 0.18, 0.13].map((s) => round(s * (0.85 + rng() * 0.3), 2));
  const cats = [...STORE_CATEGORIES].sort(() => rng() - 0.5).slice(0, 4);
  const topCategories = cats.map((name, i) => ({ name, share: shares[i] }));

  const topProducts = Array.from({ length: 4 }).map((_, i) => ({
    name: `${cats[i % cats.length]} Bestseller #${i + 1}`,
    price: round(avgPrice * (0.7 + rng() * 0.9), 2),
    estUnits: Math.round(estMonthlyOrders * (0.28 - i * 0.05) * (0.7 + rng() * 0.6)),
  }));

  const highAov = avgPrice > 45;
  const broad = productCount > 180;

  return {
    store: storeName || domain,
    domain,
    estMonthlyRevenue,
    estMonthlyOrders,
    avgPrice,
    productCount,
    topCategories,
    topProducts,
    positioning: highAov
      ? "Positioned as a premium, brand-led store leaning on higher AOV and curated bundles."
      : "Positioned as a high-volume value store competing largely on price and breadth.",
    swot: {
      strengths: [
        highAov ? "Strong average order value supports profitable paid acquisition." : "Wide catalog captures lots of long-tail search demand.",
        "Clear bestseller concentration — a few products drive most revenue.",
        broad ? "Established catalog signals operational maturity." : "Lean catalog keeps merchandising focused.",
      ],
      weaknesses: [
        broad ? "Catalog sprawl dilutes brand focus and slows the store." : "Thin catalog limits cross-sell and repeat purchase options.",
        avgPrice < 30 ? "Low AOV squeezes margins and ad headroom." : "Premium pricing raises the bar on creative and trust.",
        "Heavy reliance on a small set of hero products is a concentration risk.",
      ],
      opportunities: [
        "Missing post-purchase upsells and bundles — clear AOV upside.",
        "Underweight on short-form video; organic reach is being left on the table.",
        "Email/SMS flows look underbuilt for a store this size.",
      ],
      threats: [
        "Single-category dependence exposes them to trend shifts.",
        "New entrants can undercut on the value-priced SKUs.",
        "Rising ad costs pressure the current acquisition model.",
      ],
    },
    generatedAt: new Date().toISOString(),
  };
}
