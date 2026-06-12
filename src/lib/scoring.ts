import type {
  Economics,
  ProductSignals,
  Saturation,
  ScoreBreakdown,
  Verdict,
} from "./types";
import { clamp, round } from "./utils";

// Weights for the headline Opportunity Score. These mirror the product spec
// and are the single place to tune the model (or later, learn from outcomes).
export const WEIGHTS = {
  demand: 0.35,
  margin: 0.25,
  trend: 0.2,
  competitionAdvantage: 0.2,
} as const;

/** Map a value within [lo, hi] onto 0-100, clamped. */
function scale(value: number, lo: number, hi: number): number {
  if (hi === lo) return 0;
  return clamp(((value - lo) / (hi - lo)) * 100);
}

/** Log-scale large counts (search volume, store counts) onto 0-100. */
function logScale(value: number, lo: number, hi: number): number {
  const v = Math.log10(Math.max(value, 1));
  return scale(v, Math.log10(Math.max(lo, 1)), Math.log10(Math.max(hi, 1)));
}

export function computeEconomics(s: ProductSignals): Economics {
  const grossProfit = s.sellingPrice - s.cogs - s.shipping;
  const grossMargin = s.sellingPrice > 0 ? grossProfit / s.sellingPrice : 0;
  const breakEvenRoas = grossProfit > 0 ? s.sellingPrice / grossProfit : Infinity;
  const estNetPerOrder = grossProfit - s.adCostPerOrder;
  return {
    sellingPrice: round(s.sellingPrice, 2),
    cogs: round(s.cogs, 2),
    shipping: round(s.shipping, 2),
    grossProfit: round(grossProfit, 2),
    grossMargin: round(grossMargin, 4),
    breakEvenRoas: Number.isFinite(breakEvenRoas) ? round(breakEvenRoas, 2) : 0,
    estNetPerOrder: round(estNetPerOrder, 2),
  };
}

function demandScore(s: ProductSignals): number {
  const volume = logScale(s.searchVolume, 500, 250_000); // searches/mo
  const growth = scale(s.searchGrowth, -20, 120); // % MoM
  const intent = s.buyerIntent;
  return clamp(volume * 0.45 + growth * 0.3 + intent * 0.25);
}

function trendScore(s: ProductSignals): number {
  const social = scale(s.socialMentionsGrowth, -10, 300); // % 30d
  const virality = s.viralityIndex;
  const seasonalityPenalty = (s.seasonality / 100) * 18; // up to -18
  return clamp(social * 0.45 + virality * 0.55 - seasonalityPenalty);
}

/** Higher = a less crowded, more enterable market. */
function competitionAdvantage(s: ProductSignals): { score: number; saturation: Saturation } {
  const stores = logScale(s.competingStores, 3, 4000);
  const ads = s.adSaturation;
  const reviews = logScale(s.reviewDepth, 5, 30_000);
  const crowding = clamp(stores * 0.4 + ads * 0.4 + reviews * 0.2);
  const advantage = clamp(100 - crowding);
  const saturation: Saturation = crowding >= 66 ? "High" : crowding >= 38 ? "Medium" : "Low";
  return { score: advantage, saturation };
}

function marginScore(e: Economics): number {
  // 25% margin → ~30, 55% → ~70, 70%+ → ~92
  return scale(e.grossMargin * 100, 10, 75);
}

function verdictFor(opportunity: number, saturation: Saturation): Verdict {
  if (opportunity >= 78) return "Strong";
  if (opportunity >= 64) return "Promising";
  if (opportunity >= 48) return saturation === "High" ? "Risky" : "Mixed";
  if (opportunity >= 34) return "Risky";
  return "Avoid";
}

export function scoreProduct(s: ProductSignals): ScoreBreakdown {
  const econ = computeEconomics(s);
  const demand = round(demandScore(s));
  const trend = round(trendScore(s));
  const { score: compAdv, saturation } = competitionAdvantage(s);
  const competitionAdv = round(compAdv);
  const margin = round(marginScore(econ));

  const opportunity = round(
    demand * WEIGHTS.demand +
      margin * WEIGHTS.margin +
      trend * WEIGHTS.trend +
      competitionAdv * WEIGHTS.competitionAdvantage
  );

  return {
    opportunity,
    demand,
    margin,
    trend,
    competitionAdvantage: competitionAdv,
    saturation,
    verdict: verdictFor(opportunity, saturation),
  };
}

/** UI helper: which semantic color band a 0-100 score falls into. */
export function scoreBand(score: number): "strong" | "good" | "mid" | "weak" | "avoid" {
  if (score >= 78) return "strong";
  if (score >= 64) return "good";
  if (score >= 48) return "mid";
  if (score >= 34) return "weak";
  return "avoid";
}
