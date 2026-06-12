import { Bell, Plus, Store, TrendingUp, Zap } from "lucide-react";
import { Card, Badge } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { getOpportunityFeed } from "@/lib/demo-data";
import { verdictTone } from "@/components/ui/colors";
import { formatPct } from "@/lib/utils";

export default function AlertsPage() {
  const feed = getOpportunityFeed();
  const triggers = feed.filter((f) => f.scores.opportunity >= 70).slice(0, 5);

  const rules = [
    { icon: Zap, label: "Opportunity score above 75", scope: "All categories", active: true },
    { icon: TrendingUp, label: "Social mentions up 100%+ in 30d", scope: "Beauty, Kitchen", active: true },
    { icon: Store, label: "Tracked competitor adds a bestseller", scope: "3 stores", active: false },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="eyebrow mb-2">Alerts</div>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-ink">Never miss a mover</h1>
          <p className="mt-1.5 text-ink-muted">Get notified the moment a product crosses your threshold or a competitor makes a move.</p>
        </div>
        <Button size="sm"><Plus size={16} /> New alert</Button>
      </div>

      <Card className="p-5">
        <h2 className="mb-4 font-display text-base font-semibold text-ink">Your alert rules</h2>
        <div className="space-y-2.5">
          {rules.map((r) => (
            <div key={r.label} className="flex items-center gap-4 rounded-xl border border-white/8 bg-white/[0.02] px-4 py-3">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-500/12 text-brand-200"><r.icon size={17} /></span>
              <div className="flex-1">
                <div className="text-sm font-medium text-ink">{r.label}</div>
                <div className="text-xs text-ink-faint">{r.scope}</div>
              </div>
              <Toggle on={r.active} />
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-5">
        <div className="mb-4 flex items-center gap-2">
          <Bell size={16} className="text-brand-300" />
          <h2 className="font-display text-base font-semibold text-ink">Recently triggered</h2>
        </div>
        <div className="space-y-2">
          {triggers.map((t, i) => (
            <div key={t.displayName} className="flex items-center justify-between rounded-lg px-2 py-2.5 transition hover:bg-white/[0.03]">
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-verdict-strong" />
                <div>
                  <span className="font-medium text-ink">{t.displayName}</span>
                  <span className="ml-2 text-xs text-ink-faint">crossed score {t.scores.opportunity}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="num text-xs text-verdict-strong">{formatPct(t.signals.searchGrowth)}</span>
                <Badge tone={verdictTone(t.scores.verdict)}>{t.scores.verdict}</Badge>
                <span className="hidden text-xs text-ink-faint sm:block">{i + 1}h ago</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function Toggle({ on }: { on: boolean }) {
  return (
    <span className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${on ? "bg-brand-500" : "bg-white/10"}`}>
      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${on ? "translate-x-6" : "translate-x-1"}`} />
    </span>
  );
}
