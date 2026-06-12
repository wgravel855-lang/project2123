"use client";

import { useState } from "react";
import { Check, Copy, Loader2, Mail, Megaphone, Search, Sparkles, Tag, Video } from "lucide-react";
import { Card, Badge } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import type { MarketingPack } from "@/lib/types";

const EXAMPLES = ["Portable Blender", "Gua Sha Roller", "Posture Corrector"];

export default function MarketingPage() {
  const [product, setProduct] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [pack, setPack] = useState<MarketingPack | null>(null);

  async function run(q?: string) {
    const value = (q ?? product).trim();
    if (!value) return;
    if (q) setProduct(q);
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/marketing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ product: value }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      setPack(data.pack);
    } catch (e: any) {
      setError(e.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <div className="eyebrow mb-2">Marketing Generator</div>
        <h1 className="font-display text-2xl font-semibold tracking-tight text-ink">Launch-ready copy in one click</h1>
        <p className="mt-1.5 text-ink-muted">Enter a product and get hooks, ad copy, a description, and a full email sequence tuned to the niche.</p>
      </div>

      <Card className="p-4">
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <div className="relative flex-1">
            <Search size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-faint" />
            <Field className="pl-10" placeholder="e.g. Portable Blender" value={product} onChange={(e) => setProduct(e.target.value)} onKeyDown={(e) => e.key === "Enter" && run()} />
          </div>
          <Button onClick={() => run()} disabled={loading} className="sm:w-40">
            {loading ? <Loader2 size={18} className="animate-spin" /> : <Sparkles size={18} />}
            {loading ? "Generating…" : "Generate"}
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
      {loading && <Card className="flex items-center justify-center gap-3 p-14 text-ink-muted"><Loader2 size={20} className="animate-spin text-brand-300" /> Writing your campaign…</Card>}
      {!pack && !loading && (
        <Card className="grid place-items-center p-14 text-center">
          <div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-brand-500/12 text-brand-300"><Megaphone size={26} /></div>
          <h3 className="font-display text-lg font-semibold text-ink">Your campaign starts here</h3>
          <p className="mt-1.5 max-w-sm text-sm text-ink-muted">Enter a product to generate 50 hooks, ad copy, descriptions, and email flows.</p>
        </Card>
      )}
      {pack && <Pack pack={pack} />}
    </div>
  );
}

function Pack({ pack }: { pack: MarketingPack }) {
  return (
    <div className="animate-rise space-y-5">
      <div className="flex items-center gap-2">
        <h2 className="font-display text-lg font-semibold text-ink">{pack.product}</h2>
        <Badge tone="brand">{pack.category}</Badge>
      </div>

      <Section icon={Video} title="TikTok / Reels hooks" subtitle="50 scroll-stopping openers">
        <div className="grid gap-2 sm:grid-cols-2">
          {pack.tiktokHooks.map((h, i) => (
            <div key={i} className="group flex items-start gap-2 rounded-lg border border-white/8 bg-white/[0.02] p-2.5 text-sm text-ink-muted">
              <span className="num shrink-0 text-xs text-ink-faint">{String(i + 1).padStart(2, "0")}</span>
              <span className="flex-1">{h}</span>
              <CopyButton text={h} />
            </div>
          ))}
        </div>
      </Section>

      <div className="grid gap-5 lg:grid-cols-2">
        <Section icon={Megaphone} title="Facebook / Instagram ads">
          <div className="space-y-3">
            {pack.facebookAds.map((ad, i) => (
              <div key={i} className="rounded-xl border border-white/8 bg-white/[0.02] p-3.5">
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="text-sm font-medium text-ink">{ad.headline}</span>
                  <CopyButton text={`${ad.primaryText}\n\n${ad.headline}\n[${ad.cta}]`} />
                </div>
                <p className="text-sm leading-relaxed text-ink-muted">{ad.primaryText}</p>
                <Badge tone="neutral" className="mt-2">{ad.cta}</Badge>
              </div>
            ))}
          </div>
        </Section>

        <Section icon={Search} title="Google search ads">
          <div className="space-y-3">
            {pack.googleAds.map((ad, i) => (
              <div key={i} className="rounded-xl border border-white/8 bg-white/[0.02] p-3.5">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-sm font-medium text-brand-200">{ad.headline}</div>
                    <p className="mt-1 text-sm text-ink-muted">{ad.description}</p>
                  </div>
                  <CopyButton text={`${ad.headline}\n${ad.description}`} />
                </div>
              </div>
            ))}
          </div>
        </Section>
      </div>

      <Section icon={Tag} title="Product description">
        <div className="rounded-xl border border-white/8 bg-white/[0.02] p-4">
          <div className="mb-2 flex justify-end"><CopyButton text={pack.productDescription} label /></div>
          <p className="text-sm leading-relaxed text-ink-muted">{pack.productDescription}</p>
        </div>
      </Section>

      <Section icon={Mail} title="Email sequence" subtitle="3-part abandoned-cart flow">
        <div className="space-y-3">
          {pack.emailSequence.map((em, i) => (
            <div key={i} className="rounded-xl border border-white/8 bg-white/[0.02] p-3.5">
              <div className="mb-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge tone="brand">Email {i + 1}</Badge>
                  <span className="text-sm font-medium text-ink">{em.subject}</span>
                </div>
                <CopyButton text={`Subject: ${em.subject}\n\n${em.body}`} />
              </div>
              <p className="whitespace-pre-line text-sm leading-relaxed text-ink-muted">{em.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <div className="grid gap-5 lg:grid-cols-2">
        <Section icon={Search} title="SEO keywords">
          <div className="flex flex-wrap gap-2">
            {pack.seoKeywords.map((k) => (
              <span key={k} className="rounded-full border border-white/8 bg-white/[0.03] px-3 py-1 text-sm text-ink-muted">{k}</span>
            ))}
          </div>
        </Section>
        <Section icon={Sparkles} title="Influencer outreach DM">
          <div className="rounded-xl border border-white/8 bg-white/[0.02] p-3.5">
            <div className="mb-2 flex justify-end"><CopyButton text={pack.influencerDM} label /></div>
            <p className="text-sm leading-relaxed text-ink-muted">{pack.influencerDM}</p>
          </div>
        </Section>
      </div>
    </div>
  );
}

function Section({ icon: Icon, title, subtitle, children }: { icon: any; title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <Card className="p-5">
      <div className="mb-4 flex items-center gap-2.5">
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-500/12 text-brand-200"><Icon size={17} /></span>
        <div>
          <h3 className="font-display text-base font-semibold text-ink">{title}</h3>
          {subtitle && <p className="text-xs text-ink-faint">{subtitle}</p>}
        </div>
      </div>
      {children}
    </Card>
  );
}

function CopyButton({ text, label }: { text: string; label?: boolean }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      /* clipboard unavailable */
    }
  }
  return (
    <button onClick={copy} className="inline-flex shrink-0 items-center gap-1.5 rounded-md px-1.5 py-1 text-xs text-ink-faint transition hover:bg-white/5 hover:text-ink">
      {copied ? <Check size={13} className="text-verdict-strong" /> : <Copy size={13} />}
      {label && (copied ? "Copied" : "Copy")}
    </button>
  );
}
