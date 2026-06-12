import type {
  AnalysisNarrative,
  Economics,
  ProductSignals,
  ScoreBreakdown,
} from "../types";
import type { CategoryBaseline } from "../catalog";
import { formatCompact, formatPct, round } from "../utils";

/**
 * Generate the written analysis.
 *
 * DEMO MODE: data-grounded templates — every sentence is computed from the
 * actual signals + scores, so it reads like reasoning rather than filler.
 *
 * PRODUCTION: if OPENAI_API_KEY is set, send the same {signals, scores,
 * economics} as structured context to the model and return its JSON. The
 * template output below doubles as a high-quality fallback / few-shot example.
 */
export function generateAnalysis(
  name: string,
  category: CategoryBaseline,
  s: ProductSignals,
  scores: ScoreBreakdown,
  econ: Economics
): AnalysisNarrative {
  // if (process.env.OPENAI_API_KEY) return await openAiAnalysis(...)
  const marginPct = round(econ.grossMargin * 100);
  const strong = (n: number) => n >= 70;
  const weak = (n: number) => n < 50;

  const summary =
    `${name} sits in the ${category.label.toLowerCase()} niche with an opportunity score of ` +
    `${scores.opportunity}/100 (${scores.verdict.toLowerCase()}). Demand looks ` +
    `${strong(scores.demand) ? "healthy" : weak(scores.demand) ? "thin" : "moderate"} at ~` +
    `${formatCompact(s.searchVolume)} monthly searches (${formatPct(s.searchGrowth)} MoM), the market is ` +
    `${scores.saturation.toLowerCase()} saturation, and estimated gross margin is ${marginPct}%. ` +
    (scores.opportunity >= 64
      ? "The numbers support testing this with paid traffic."
      : scores.opportunity >= 48
      ? "Worth a small, controlled test before scaling spend."
      : "Margins or competition make this a hard one to win profitably right now.");

  const strengths: string[] = [];
  const weaknesses: string[] = [];
  const opportunities: string[] = [];
  const risks: string[] = [];
  const improvements: string[] = [];

  if (strong(scores.demand))
    strengths.push(
      `Strong, real demand — ~${formatCompact(s.searchVolume)} searches/mo with ${formatPct(s.searchGrowth)} momentum.`
    );
  if (strong(scores.trend))
    strengths.push(
      `Trending hard on social — mentions ${formatPct(s.socialMentionsGrowth)} over 30 days, virality index ${s.viralityIndex}.`
    );
  if (marginPct >= 55)
    strengths.push(
      `Comfortable margins (${marginPct}%) leave room for ad spend — break-even ROAS is just ${econ.breakEvenRoas}x.`
    );
  if (scores.saturation === "Low")
    strengths.push(`Low saturation — only ~${formatCompact(s.competingStores)} established stores competing.`);
  if (s.shipping <= 4.5)
    strengths.push(`Light, cheap to ship ($${s.shipping}) which protects the margin at scale.`);

  if (weak(scores.demand))
    weaknesses.push(`Demand is thin (~${formatCompact(s.searchVolume)} searches/mo) — top-of-funnel will be expensive.`);
  if (scores.saturation === "High")
    weaknesses.push(`High saturation — ~${formatCompact(s.competingStores)} stores and ${s.adSaturation}/100 ad density.`);
  if (marginPct < 45)
    weaknesses.push(`Tight margin (${marginPct}%) means you need a ${econ.breakEvenRoas}x ROAS just to break even.`);
  if (s.reviewDepth > 5000)
    weaknesses.push(`Entrenched incumbents — top listings average ${formatCompact(s.reviewDepth)} reviews.`);
  if (weaknesses.length === 0) weaknesses.push("No major structural weaknesses in the data — execution risk is the main variable.");

  opportunities.push(
    scores.trend >= 60
      ? "Ride the current trend wave with organic short-form video before paid costs catch up."
      : "Differentiate on bundle/offer rather than the raw product — the category rewards positioning."
  );
  if (marginPct >= 50)
    opportunities.push(`Add a 2-pack or accessory upsell to lift AOV; the ${marginPct}% margin absorbs a discount.`);
  opportunities.push(
    scores.saturation === "Low"
      ? "First-mover angle — claim the keyword and creative space before the niche fills in."
      : "Win on creative quality and UGC; the product is proven, the gap is better marketing."
  );

  if (s.seasonality >= 55)
    risks.push(`Seasonality risk (${s.seasonality}/100) — demand may fade off-peak, so plan inventory tightly.`);
  if (scores.verdict === "Risky" || scores.verdict === "Avoid")
    risks.push("Combined competition and margin pressure make profitable scaling difficult without an edge.");
  risks.push(
    s.adCostPerOrder >= econ.grossProfit
      ? `Estimated ad cost per order ($${s.adCostPerOrder}) exceeds gross profit ($${econ.grossProfit}) — fix the funnel before scaling.`
      : `Keep CPA under $${round(econ.grossProfit, 2)} to stay profitable per order.`
  );

  improvements.push(`Target a retail price near $${Math.round(econ.sellingPrice)} and source COGS below $${econ.cogs} to protect margin.`);
  improvements.push("Lead with a 15-second problem→solution hook; this category converts on demonstration, not features.");
  if (scores.saturation !== "Low") improvements.push("Build a branded angle (name, packaging, guarantee) to escape the price race.");

  return { summary, strengths, weaknesses, opportunities, risks, improvements };
}
