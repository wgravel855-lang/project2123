"use client";

import { useMemo, useState } from "react";
import { ArrowUpDown, SlidersHorizontal } from "lucide-react";
import { Card, Badge } from "@/components/ui/Card";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { Sparkline } from "@/components/ui/Sparkline";
import { verdictTone, saturationTone, BAND_HEX } from "@/components/ui/colors";
import { scoreBand } from "@/lib/scoring";
import type { AnalyzedProduct, Saturation } from "@/lib/types";
import { formatCompact, formatCurrency, formatPct } from "@/lib/utils";

type SortKey = "opportunity" | "demand" | "margin" | "trend";

export function OpportunityExplorer({ feed }: { feed: AnalyzedProduct[] }) {
  const categories = useMemo(() => ["All", ...Array.from(new Set(feed.map((f) => f.category)))], [feed]);
  const [cat, setCat] = useState("All");
  const [sat, setSat] = useState<"All" | Saturation>("All");
  const [sort, setSort] = useState<SortKey>("opportunity");

  const rows = useMemo(() => {
    return feed
      .filter((f) => cat === "All" || f.category === cat)
      .filter((f) => sat === "All" || f.scores.saturation === sat)
      .sort((a, b) => {
        if (sort === "margin") return b.scores.margin - a.scores.margin;
        if (sort === "demand") return b.scores.demand - a.scores.demand;
        if (sort === "trend") return b.scores.trend - a.scores.trend;
        return b.scores.opportunity - a.scores.opportunity;
      });
  }, [feed, cat, sat, sort]);

  return (
    <div className="space-y-5">
      {/* Filters */}
      <Card className="flex flex-col gap-4 p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <SlidersHorizontal size={15} className="text-ink-faint" />
          {categories.map((c) => (
            <Chip key={c} active={cat === c} onClick={() => setCat(c)}>{c}</Chip>
          ))}
        </div>
        <div className="flex items-center gap-2">
          {(["All", "Low", "Medium", "High"] as const).map((s) => (
            <Chip key={s} active={sat === s} onClick={() => setSat(s)}>{s === "All" ? "All sat." : s}</Chip>
          ))}
          <div className="relative">
            <ArrowUpDown size={14} className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-ink-faint" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="h-9 rounded-lg border border-white/8 bg-white/[0.03] pl-8 pr-3 text-sm text-ink-muted outline-none focus:border-brand-400/40"
            >
              <option value="opportunity">Opportunity</option>
              <option value="demand">Demand</option>
              <option value="margin">Margin</option>
              <option value="trend">Trend</option>
            </select>
          </div>
        </div>
      </Card>

      <div className="text-sm text-ink-faint">{rows.length} products</div>

      <div className="grid gap-3 md:grid-cols-2">
        {rows.map((p) => (
          <Card key={p.displayName} className="glass-hover p-4">
            <div className="flex gap-4">
              <ScoreRing score={p.scores.opportunity} size={76} stroke={7} label="" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="truncate font-medium text-ink">{p.displayName}</h3>
                  <Badge tone={verdictTone(p.scores.verdict)}>{p.scores.verdict}</Badge>
                </div>
                <div className="mt-0.5 text-xs text-ink-faint">{p.category}</div>
                <div className="mt-2.5 flex items-center gap-4">
                  <MiniStat label="searches" value={formatCompact(p.signals.searchVolume)} />
                  <MiniStat label="growth" value={formatPct(p.signals.searchGrowth)} tone="up" />
                  <MiniStat label="margin" value={`${Math.round(p.economics.grossMargin * 100)}%`} />
                </div>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-white/8 pt-3">
              <Badge tone={saturationTone(p.scores.saturation)}>{p.scores.saturation} saturation</Badge>
              <div className="flex items-center gap-3">
                <SubScore label="D" value={p.scores.demand} />
                <SubScore label="M" value={p.scores.margin} />
                <SubScore label="T" value={p.scores.trend} />
                <SubScore label="C" value={p.scores.competitionAdvantage} />
                <Sparkline data={p.trend12w} width={70} height={26} />
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border px-3 py-1 text-xs transition ${
        active ? "border-brand-400/40 bg-brand-500/15 text-brand-100" : "border-white/8 bg-white/[0.03] text-ink-muted hover:text-ink"
      }`}
    >
      {children}
    </button>
  );
}

function MiniStat({ label, value, tone }: { label: string; value: string; tone?: "up" }) {
  return (
    <div>
      <div className={`num text-sm font-semibold ${tone === "up" ? "text-verdict-strong" : "text-ink"}`}>{value}</div>
      <div className="text-[0.65rem] uppercase tracking-wide text-ink-faint">{label}</div>
    </div>
  );
}

function SubScore({ label, value }: { label: string; value: number }) {
  const color = BAND_HEX[scoreBand(value)];
  return (
    <div className="flex items-center gap-1" title={`${label}: ${value}`}>
      <span className="text-[0.65rem] text-ink-faint">{label}</span>
      <span className="num text-xs font-semibold" style={{ color }}>{value}</span>
    </div>
  );
}
