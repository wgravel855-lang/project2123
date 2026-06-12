import { generateAnalysis } from "./providers/ai";
import { buildTrendSeries, getProductSignals, resolveInput } from "./providers/data";
import { computeEconomics, scoreProduct } from "./scoring";
import type { AnalyzedProduct } from "./types";

/** Full product analysis pipeline: input → signals → scores → narrative. */
export function analyzeProduct(raw: string): AnalyzedProduct {
  const input = resolveInput(raw);
  const signals = getProductSignals(input);
  const scores = scoreProduct(signals);
  const economics = computeEconomics(signals);
  const narrative = generateAnalysis(input.displayName, input.category, signals, scores, economics);
  const trend12w = buildTrendSeries(input, signals.searchGrowth);

  return {
    query: input.query,
    displayName: input.displayName,
    category: input.category.label,
    inputType: input.inputType,
    marketplace: input.marketplace,
    signals,
    scores,
    economics,
    narrative,
    trend12w,
    generatedAt: new Date().toISOString(),
  };
}
