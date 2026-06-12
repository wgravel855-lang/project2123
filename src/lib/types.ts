// Core domain types shared across the scoring engine, data providers,
// AI layer, and UI.

export type Saturation = "Low" | "Medium" | "High";

export type Verdict = "Strong" | "Promising" | "Mixed" | "Risky" | "Avoid";

export type InputType = "name" | "product_url" | "store_url";

/**
 * Raw market signals for a product. In demo mode these come from
 * src/lib/providers/data.ts (deterministic). In production they come from
 * real trend/marketplace/ad-intelligence APIs behind the same interface.
 */
export interface ProductSignals {
  // Demand
  searchVolume: number; // est. monthly searches
  searchGrowth: number; // % MoM, may be negative
  buyerIntent: number; // 0-100
  // Trend
  socialMentionsGrowth: number; // % over 30d
  viralityIndex: number; // 0-100
  seasonality: number; // 0-100, higher = more seasonal (riskier)
  // Competition
  competingStores: number;
  adSaturation: number; // 0-100
  reviewDepth: number; // avg reviews of top listings (entrenchment)
  // Economics (USD)
  sellingPrice: number;
  cogs: number;
  shipping: number;
  adCostPerOrder: number; // estimated CPA
}

export interface Economics {
  sellingPrice: number;
  cogs: number;
  shipping: number;
  grossProfit: number;
  grossMargin: number; // 0-1
  breakEvenRoas: number;
  estNetPerOrder: number; // after estimated ad cost
}

export interface ScoreBreakdown {
  opportunity: number; // 0-100, the headline number
  demand: number;
  margin: number;
  trend: number;
  competitionAdvantage: number; // higher = less crowded
  saturation: Saturation;
  verdict: Verdict;
}

export interface AnalysisNarrative {
  summary: string;
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  risks: string[];
  improvements: string[];
}

export interface AnalyzedProduct {
  query: string;
  displayName: string;
  category: string;
  inputType: InputType;
  marketplace?: string;
  signals: ProductSignals;
  scores: ScoreBreakdown;
  economics: Economics;
  narrative: AnalysisNarrative;
  trend12w: number[]; // last 12 weeks of normalized interest for sparkline
  generatedAt: string;
}

export interface MarketingPack {
  product: string;
  category: string;
  tiktokHooks: string[];
  facebookAds: { primaryText: string; headline: string; cta: string }[];
  googleAds: { headline: string; description: string }[];
  productDescription: string;
  emailSequence: { subject: string; body: string }[];
  seoKeywords: string[];
  influencerDM: string;
}

export interface CompetitorReport {
  store: string;
  domain: string;
  estMonthlyRevenue: number;
  estMonthlyOrders: number;
  avgPrice: number;
  productCount: number;
  topCategories: { name: string; share: number }[];
  topProducts: { name: string; price: number; estUnits: number }[];
  swot: {
    strengths: string[];
    weaknesses: string[];
    opportunities: string[];
    threats: string[];
  };
  positioning: string;
  generatedAt: string;
}
