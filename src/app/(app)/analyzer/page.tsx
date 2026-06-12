"use client";

import { useState } from "react";
import { Gauge, Loader2, Search, TrendingUp } from "lucide-react";
import { Card, Badge } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { ScoreBars } from "@/components/ui/ScoreBars";
import { Sparkline } from "@/components/ui/Sparkline";
import { verdictTone, saturationTone, BAND_HEX } from "@/components/ui/colors";
import { scoreBand } from "@/lib/scoring";
import type { AnalyzedProduct } from "@/lib/types";
import { formatCompact, formatCurrency, formatPct } from "@/lib/utils";

const EXAMPLES = ["Portable Blender", "LED Face Mask", "Posture Corrector", "amazon.com/dp/B0..."];

export default function AnalyzerPage() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<AnalyzedProduct | null>(null);

  async function run(q?: string) {
    const value = (q ?? query).trim();
    if (!value) return;
    if (q) setQuery(q);
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: value }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      setResult(data.result);
    } catch (e: any) {
      setError(e.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <div className="eyebrow mb-2">Product Analyzer</div>
        <h1 className="font-display text-2xl font-semibold tracking-tight text-ink">Score any product</h1>
        <p className="mt-1.5 text-ink-muted">Enter a product name, a product link, or a competitor URL. You&apos;ll get a weighted verdict and the reasoning behind it.</p>
      </div>

      <Card className="p-4">
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <div className="relative flex-1">
            <Search size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-faint" />
            <Field
              className="pl-10"
              placeholder="e.g. Portable Blender"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && run()}
            />
          </div>
          <Button onClick={() => run()} disabled={loading} className="sm:w-36">
            {loading ? <Loader2 size={18} className="animate-spin" /> : <Gauge size={18} />}
            {loading ? "Scoring…" : "Analyze"}
          </Button>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-xs text-ink-faint">Try:</span>
          {EXAMPLES.map((ex) => (
            <button key={ex} onClick={() => run(ex)} className="rounded-full border border-white/8 bg-white/[0.03] px-2.5 py-1 text-xs text-ink-muted transition hover:border-brand-400/30 hover:text-ink">
              {ex}
            </button>
          ))}
        </div>
      </Card>

      {error && <Card className="border-verdict-weak/30 p-4 text-sm text-verdict-weak">{error}</Card>}

      {!result && !loading && <EmptyState />}
      {loading && <LoadingState />}
      {result && <Result data={result} />}
    </div>
  );
}

function Result({ data }: { data: AnalyzedProduct }) {
  const { scores: s, economics: e, signals: sig, narrative: n } = data;
  return (
    <div className="animate-rise space-y-5">
      {/* Headline */}
      <Card className="p-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-center">
          <div className="flex flex-col items-center gap-3">
            <ScoreRing score={s.opportunity} size={180} />
            <Badge tone={verdictTone(s.verdict)} className="px-3 py-1 text-sm">{s.verdict} opportunity</Badge>
          </div>
          <div className="flex-1">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <h2 className="font-display text-xl font-semibold text-ink">{data.displayName}</h2>
              <Badge tone="brand">{data.category}</Badge>
              {data.marketplace && <Badge tone="neutral">{data.marketplace}</Badge>}
              <Badge tone={saturationTone(s.saturation)}>{s.saturation} saturation</Badge>
            </div>
            <p className="text-[0.95rem] leading-relaxed text-ink-muted">{n.summary}</p>
          </div>
        </div>
      </Card>

      <div className="grid gap-5 lg:grid-cols-[1fr_1.3fr]">
        {/* Score breakdown */}
        <Card className="p-5">
          <h3 className="mb-4 font-display text-base font-semibold text-ink">Score breakdown</h3>
          <ScoreBars
            items={[
              { label: "Demand", value: s.demand, hint: `${formatCompact(sig.searchVolume)} searches/mo · ${formatPct(sig.searchGrowth)} MoM` },
              { label: "Margin", value: s.margin, hint: `${Math.round(e.grossMargin * 100)}% gross · break-even ${e.breakEvenRoas}x ROAS` },
              { label: "Trend", value: s.trend, hint: `${formatPct(sig.socialMentionsGrowth)} social 30d · virality ${sig.viralityIndex}` },
              { label: "Low competition", value: s.competitionAdvantage, hint: `${formatCompact(sig.competingStores)} stores · ${sig.adSaturation}/100 ad density` },
            ]}
          />
          <div className="mt-5 flex items-center gap-3 rounded-xl border border-white/8 bg-white/[0.02] p-3">
            <TrendingUp size={16} className="text-brand-300" />
            <span className="text-sm text-ink-muted">12-week interest</span>
            <div className="ml-auto"><Sparkline data={data.trend12w} width={140} height={34} /></div>
          </div>
        </Card>

        {/* Economics */}
        <Card className="p-5">
          <h3 className="mb-4 font-display text-base font-semibold text-ink">Unit economics</h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <Metric label="Sell price" value={formatCurrency(e.sellingPrice, 2)} />
            <Metric label="Product cost" value={formatCurrency(e.cogs, 2)} />
            <Metric label="Shipping" value={formatCurrency(e.shipping, 2)} />
            <Metric label="Gross profit" value={formatCurrency(e.grossProfit, 2)} tone={e.grossProfit > 0 ? "good" : "bad"} />
            <Metric label="Gross margin" value={`${Math.round(e.grossMargin * 100)}%`} tone={e.grossMargin >= 0.4 ? "good" : "warn"} />
            <Metric label="Break-even ROAS" value={`${e.breakEvenRoas}x`} tone={e.breakEvenRoas <= 2.5 ? "good" : "warn"} />
          </div>
          <div className="mt-4 rounded-xl border border-white/8 bg-white/[0.02] p-3.5">
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-ink-muted">Est. net per order (after ads)</span>
              <span className="num text-lg font-semibold" style={{ color: BAND_HEX[scoreBand(e.estNetPerOrder > 0 ? 80 : 30)] }}>
                {formatCurrency(e.estNetPerOrder, 2)}
              </span>
            </div>
          </div>
        </Card>
      </div>

      {/* SWOT-style narrative */}
      <div className="grid gap-4 md:grid-cols-2">
        <NarrativeCard title="Strengths" tone="strong" items={n.strengths} />
        <NarrativeCard title="Weaknesses" tone="weak" items={n.weaknesses} />
        <NarrativeCard title="Opportunities" tone="brand" items={n.opportunities} />
        <NarrativeCard title="Risks" tone="mid" items={n.risks} />
      </div>

      <Card className="p-5">
        <h3 className="mb-3 font-display text-base font-semibold text-ink">How to improve the odds</h3>
        <ul className="space-y-2.5">
          {n.improvements.map((imp, i) => (
            <li key={i} className="flex gap-3 text-sm text-ink-muted">
              <span className="num mt-0.5 text-brand-300">{String(i + 1).padStart(2, "0")}</span>
              {imp}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

function Metric({ label, value, tone }: { label: string; value: string; tone?: "good" | "warn" | "bad" }) {
  const color = tone === "good" ? "text-verdict-strong" : tone === "warn" ? "text-verdict-mid" : tone === "bad" ? "text-verdict-avoid" : "text-ink";
  return (
    <div className="rounded-xl border border-white/8 bg-white/[0.02] p-3">
      <div className="text-xs text-ink-faint">{label}</div>
      <div className={`num mt-1 text-lg font-semibold ${color}`}>{value}</div>
    </div>
  );
}

function NarrativeCard({ title, items, tone }: { title: string; items: string[]; tone: "strong" | "weak" | "brand" | "mid" }) {
  const dot = { strong: "bg-verdict-strong", weak: "bg-verdict-weak", brand: "bg-brand-400", mid: "bg-verdict-mid" }[tone];
  return (
    <Card className="p-5">
      <h3 className="mb-3 flex items-center gap-2 font-display text-base font-semibold text-ink">
        <span className={`h-2 w-2 rounded-full ${dot}`} /> {title}
      </h3>
      <ul className="space-y-2.5">
        {items.map((it, i) => (
          <li key={i} className="text-sm leading-relaxed text-ink-muted">{it}</li>
        ))}
      </ul>
    </Card>
  );
}

function EmptyState() {
  return (
    <Card className="grid place-items-center p-14 text-center">
      <div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-brand-500/12 text-brand-300"><Gauge size={26} /></div>
      <h3 className="font-display text-lg font-semibold text-ink">Run your first analysis</h3>
      <p className="mt-1.5 max-w-sm text-sm text-ink-muted">Type a product above or pick an example. You&apos;ll get a 0–100 opportunity score with the full reasoning.</p>
    </Card>
  );
}

function LoadingState() {
  return (
    <Card className="flex items-center justify-center gap-3 p-14 text-ink-muted">
      <Loader2 size={20} className="animate-spin text-brand-300" />
      Crunching demand, margin, trend and competition…
    </Card>
  );
}
