import type { Saturation, Verdict } from "@/lib/types";

export type Band = "strong" | "good" | "mid" | "weak" | "avoid";

export const BAND_HEX: Record<Band, string> = {
  strong: "#34D399",
  good: "#A3E635",
  mid: "#FBBF24",
  weak: "#FB7185",
  avoid: "#F43F5E",
};

export function verdictTone(v: Verdict): Band {
  switch (v) {
    case "Strong": return "strong";
    case "Promising": return "good";
    case "Mixed": return "mid";
    case "Risky": return "weak";
    default: return "avoid";
  }
}

export function saturationTone(s: Saturation): Band {
  return s === "Low" ? "strong" : s === "Medium" ? "mid" : "avoid";
}
