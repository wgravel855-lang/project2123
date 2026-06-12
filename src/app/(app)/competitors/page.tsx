"use client";

import { useState } from "react";
import { Loader2, Package, Search, Store, TrendingUp } from "lucide-react";
import { Card, Badge } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import type { CompetitorReport } from "@/lib/types";
import { formatCompact, formatCurrency } from "@/lib/utils";

const EXAMPLES = ["allbirds.com", "gymshark.com", "mvmt.com"];

export default function CompetitorsPage() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [report, setReport] = useState<CompetitorReport | null>(null);

  async function run(q?: string) {
    const value = (q ?? url).trim();
    if (!value) return;
    if (q) setUrl(q);
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/competitor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: value }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      setReport(data.report);
    } catch (e: any) {
      setError(e.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <div className="eyebrow mb-2">Competitor Scanner</div>
        <h1 className="font-display text-2xl font-semibold tracking-tight text-ink">Read any store in seconds</h1>
        <p className="mt-1.5 text-ink-muted">Paste a competitor&apos;s store URL for an estimated revenue read, bestsellers, positioning and a clean SWOT.</p>
      </div>

      <Card className="p-4">
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <div className="relative flex-1">
            <Search size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-faint" />
            <Field className="pl-10" placeholder="e.g. competitor-store.com" value={url} onChange={(e) => setUrl(e.target.value)} onKeyDown={(e) => e.key === "Enter" && run()} />
          </div>
          <Button onClick={() => run()} disabled={loading} className="sm:w-36">
            {loading ? <Loader2 size={18} className="animate-spin" /> : <Store size={18} />}
            {loading ? "Scanning…" : "Scan store"}
          </Button>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-xs text-ink-faint">Try:</span>
          {EXAMPLES.map((ex) => (
            <button key={ex} onClick={() => run(ex)} className="rounded-full border border-white/8 bg-white/[0.03] px-2.5 py-1 text-xs text-ink-muted transition hover:border-brand-400/30 hover:text-ink">{ex}</button>
          ))}
        </div>
      </Card>

      {error && <Card className="border-verdict-weak/30 p-4 text-sm text-verdict-weak">{error}</Card>}
      {loading && <Card className="flex items-center justify-center gap-3 p-14 text-ink-muted"><Loader2 size={20} className="animate-spin text-brand-300" /> Estimating revenue and mapping the catalog…</Card>}
      {!report && !loading && (
        <Card className="grid place-items-center p-14 text-center">
          <div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-brand-500/12 text-brand-300"><Store size={26} /></div>
          <h3 className="font-display text-lg font-semibold text-ink">Scan your first competitor</h3>
          <p className="mt-1.5 max-w-sm text-sm text-ink-muted">Paste any store URL to see estimated revenue, bestsellers and a full SWOT.</p>
        </Card>
      )}
      {report && <Report r={report} />}
    </div>
  );
}

function Report({ r }: { r: CompetitorReport }) {
  return (
    <div className="animate-rise space-y-5">
      <Card className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-semibold text-ink">{r.store}</h2>
            <a href={`https://${r.domain}`} target="_blank" rel="noreferrer" className="text-sm text-brand-200 hover:underline">{r.domain}</a>
          </div>
          <Badge tone="brand">Demo estimate</Badge>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted">{r.positioning}</p>
        <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
          <Kpi icon={TrendingUp} label="Est. monthly revenue" value={formatCurrency(r.estMonthlyRevenue)} />
          <Kpi icon={Package} label="Est. monthly orders" value={formatCompact(r.estMonthlyOrders)} />
          <Kpi label="Avg order value" value={formatCurrency(r.avgPrice, 2)} />
          <Kpi label="Products listed" value={String(r.productCount)} />
        </div>
      </Card>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card className="p-5">
          <h3 className="mb-4 font-display text-base font-semibold text-ink">Category mix</h3>
          <div className="space-y-3">
            {r.topCategories.map((c) => (
              <div key={c.name}>
                <div className="mb-1 flex justify-between text-sm">
                  <span className="text-ink-muted">{c.name}</span>
                  <span className="num text-ink">{Math.round(c.share * 100)}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/[0.06]">
                  <div className="h-full rounded-full bg-gradient-to-r from-brand-400 to-brand-600" style={{ width: `${Math.min(100, c.share * 100)}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <h3 className="mb-4 font-display text-base font-semibold text-ink">Likely bestsellers</h3>
          <div className="space-y-2.5">
            {r.topProducts.map((p, i) => (
              <div key={i} className="flex items-center justify-between rounded-lg border border-white/8 bg-white/[0.02] px-3 py-2.5">
                <span className="text-sm text-ink-muted">{p.name}</span>
                <div className="flex items-center gap-4 text-sm">
                  <span className="num text-ink">{formatCurrency(p.price, 2)}</span>
                  <span className="num text-ink-faint">~{formatCompact(p.estUnits)}/mo</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <SwotCard title="Strengths" tone="strong" items={r.swot.strengths} />
        <SwotCard title="Weaknesses" tone="weak" items={r.swot.weaknesses} />
        <SwotCard title="Opportunities" tone="brand" items={r.swot.opportunities} />
        <SwotCard title="Threats" tone="mid" items={r.swot.threats} />
      </div>
    </div>
  );
}

function Kpi({ icon: Icon, label, value }: { icon?: any; label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/8 bg-white/[0.02] p-3.5">
      <div className="flex items-center gap-1.5 text-xs text-ink-faint">{Icon && <Icon size={13} />}{label}</div>
      <div className="num mt-1 text-lg font-semibold text-ink">{value}</div>
    </div>
  );
}

function SwotCard({ title, items, tone }: { title: string; items: string[]; tone: "strong" | "weak" | "brand" | "mid" }) {
  const dot = { strong: "bg-verdict-strong", weak: "bg-verdict-weak", brand: "bg-brand-400", mid: "bg-verdict-mid" }[tone];
  return (
    <Card className="p-5">
      <h3 className="mb-3 flex items-center gap-2 font-display text-base font-semibold text-ink">
        <span className={`h-2 w-2 rounded-full ${dot}`} /> {title}
      </h3>
      <ul className="space-y-2.5">
        {items.map((it, i) => <li key={i} className="text-sm leading-relaxed text-ink-muted">{it}</li>)}
      </ul>
    </Card>
  );
}
