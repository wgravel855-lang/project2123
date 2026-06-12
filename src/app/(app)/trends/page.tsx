import { ArrowDownRight, ArrowUpRight, Flame, Snowflake } from "lucide-react";
import { Card, Badge } from "@/components/ui/Card";
import { Sparkline } from "@/components/ui/Sparkline";
import { getOpportunityFeed } from "@/lib/demo-data";
import { BAND_HEX, verdictTone } from "@/components/ui/colors";
import { scoreBand } from "@/lib/scoring";
import { formatCompact, formatPct } from "@/lib/utils";

export default function TrendsPage() {
  const feed = getOpportunityFeed();
  const rising = [...feed].sort((a, b) => b.signals.socialMentionsGrowth - a.signals.socialMentionsGrowth).slice(0, 6);
  const cooling = [...feed].sort((a, b) => a.signals.searchGrowth - b.signals.searchGrowth).slice(0, 4);

  return (
    <div className="space-y-6">
      <div>
        <div className="eyebrow mb-2">Trend Discovery</div>
        <h1 className="font-display text-2xl font-semibold tracking-tight text-ink">Catch products on the way up</h1>
        <p className="mt-1.5 text-ink-muted">Momentum across niches over the last 12 weeks — so you ride the wave instead of chasing it.</p>
      </div>

      <Card className="p-5">
        <div className="mb-4 flex items-center gap-2">
          <Flame size={17} className="text-verdict-mid" />
          <h2 className="font-display text-base font-semibold text-ink">Heating up</h2>
        </div>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {rising.map((p) => {
            const color = BAND_HEX[scoreBand(p.scores.opportunity)];
            return (
              <div key={p.displayName} className="rounded-xl border border-white/8 bg-white/[0.02] p-4">
                <div className="flex items-start justify-between">
                  <div className="min-w-0">
                    <h3 className="truncate font-medium text-ink">{p.displayName}</h3>
                    <div className="mt-0.5 text-xs text-ink-faint">{p.category}</div>
                  </div>
                  <Badge tone={verdictTone(p.scores.verdict)}>{p.scores.opportunity}</Badge>
                </div>
                <div className="my-3"><Sparkline data={p.trend12w} width={240} height={44} color={color} /></div>
                <div className="flex items-center justify-between text-sm">
                  <span className="num text-ink-muted">{formatCompact(p.signals.searchVolume)} searches</span>
                  <span className="num flex items-center gap-1 text-verdict-strong"><ArrowUpRight size={14} />{formatPct(p.signals.socialMentionsGrowth)}</span>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      <Card className="p-5">
        <div className="mb-4 flex items-center gap-2">
          <Snowflake size={17} className="text-signal" />
          <h2 className="font-display text-base font-semibold text-ink">Cooling off</h2>
        </div>
        <div className="space-y-2.5">
          {cooling.map((p) => (
            <div key={p.displayName} className="flex items-center justify-between rounded-lg border border-white/8 bg-white/[0.02] px-3.5 py-2.5">
              <div>
                <span className="font-medium text-ink">{p.displayName}</span>
                <span className="ml-2 text-xs text-ink-faint">{p.category}</span>
              </div>
              <div className="flex items-center gap-4">
                <Sparkline data={p.trend12w} width={90} height={26} color="#FB7185" />
                <span className="num flex items-center gap-1 text-sm text-verdict-weak"><ArrowDownRight size={14} />{formatPct(p.signals.searchGrowth)}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
