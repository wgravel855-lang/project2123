import Link from "next/link";
import { ArrowUpRight, Compass, Gauge, Sparkles, Store, TrendingUp } from "lucide-react";
import { Card, Badge } from "@/components/ui/Card";
import { ScoreRingMini } from "@/components/ui/ScoreRing";
import { Sparkline } from "@/components/ui/Sparkline";
import { Button } from "@/components/ui/Button";
import { getDashboardStats } from "@/lib/demo-data";
import { verdictTone, saturationTone } from "@/components/ui/colors";
import { formatCompact, formatPct } from "@/lib/utils";

export default function DashboardPage() {
  const stats = getDashboardStats();
  const top = stats.feed.slice(0, 6);
  const movers = stats.feed.filter((f) => f.signals.searchGrowth > 0).slice(0, 5);

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="eyebrow mb-2">Overview</div>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-ink">Your research desk</h1>
        </div>
        <Link href="/analyzer"><Button size="sm"><Gauge size={16} /> Analyze a product</Button></Link>
      </div>

      {/* Stat row */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <StatCard icon={Gauge} label="Products analyzed" value={formatCompact(stats.analyzed)} trend="+12% this week" />
        <StatCard icon={Compass} label="Live opportunities" value={String(stats.opportunities)} trend="updated hourly" />
        <StatCard icon={Store} label="Competitor scans" value={String(stats.competitorScans)} trend="+5 this week" />
        <StatCard icon={TrendingUp} label="Avg score" value={String(stats.avgScore)} trend="across feed" />
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        {/* Top opportunities */}
        <Card className="p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-ink">Top opportunities</h2>
            <Link href="/opportunities" className="flex items-center gap-1 text-sm text-brand-200 hover:underline">
              View all <ArrowUpRight size={14} />
            </Link>
          </div>
          <div className="space-y-1.5">
            {top.map((p) => (
              <div key={p.displayName} className="flex items-center gap-4 rounded-xl px-2 py-2.5 transition hover:bg-white/[0.03]">
                <ScoreRingMini score={p.scores.opportunity} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="truncate font-medium text-ink">{p.displayName}</span>
                    <Badge tone={verdictTone(p.scores.verdict)}>{p.scores.verdict}</Badge>
                  </div>
                  <div className="mt-0.5 flex items-center gap-3 text-xs text-ink-faint">
                    <span>{p.category}</span>
                    <span className="num text-verdict-strong">{formatPct(p.signals.searchGrowth)}</span>
                  </div>
                </div>
                <Sparkline data={p.trend12w} width={84} height={28} />
              </div>
            ))}
          </div>
        </Card>

        {/* Side column */}
        <div className="space-y-5">
          <Card className="p-5">
            <div className="mb-3 flex items-center gap-2">
              <Sparkles size={16} className="text-brand-300" />
              <h2 className="font-display text-base font-semibold text-ink">Biggest movers</h2>
            </div>
            <div className="space-y-3">
              {movers.map((m) => (
                <div key={m.displayName} className="flex items-center justify-between gap-3">
                  <span className="truncate text-sm text-ink-muted">{m.displayName}</span>
                  <Badge tone={saturationTone(m.scores.saturation)}>{formatPct(m.signals.socialMentionsGrowth)} social</Badge>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <h2 className="mb-3 font-display text-base font-semibold text-ink">Quick actions</h2>
            <div className="grid gap-2">
              <QuickLink href="/analyzer" icon={Gauge} label="Score a product" />
              <QuickLink href="/competitors" icon={Store} label="Scan a competitor" />
              <QuickLink href="/marketing" icon={Sparkles} label="Generate marketing" />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, trend }: { icon: any; label: string; value: string; trend: string }) {
  return (
    <Card className="p-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-500/12 text-brand-200"><Icon size={17} /></span>
      </div>
      <div className="num text-2xl font-semibold text-ink">{value}</div>
      <div className="mt-0.5 text-sm text-ink-muted">{label}</div>
      <div className="mt-1 text-xs text-ink-faint">{trend}</div>
    </Card>
  );
}

function QuickLink({ href, icon: Icon, label }: { href: string; icon: any; label: string }) {
  return (
    <Link href={href} className="flex items-center gap-3 rounded-xl border border-white/8 bg-white/[0.02] px-3 py-2.5 text-sm text-ink-muted transition hover:border-brand-400/30 hover:bg-brand-500/[0.06] hover:text-ink">
      <Icon size={16} className="text-brand-300" />
      {label}
      <ArrowUpRight size={14} className="ml-auto" />
    </Link>
  );
}
