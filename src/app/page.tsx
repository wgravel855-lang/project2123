import Link from "next/link";
import {
  ArrowRight,
  Check,
  Compass,
  Gauge,
  LineChart,
  Radar,
  Sparkles,
  Store,
  Target,
  Wand2,
  Zap,
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { Card, Badge } from "@/components/ui/Card";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { ScoreBars } from "@/components/ui/ScoreBars";
import { Sparkline } from "@/components/ui/Sparkline";
import { RoiCalculator } from "@/components/landing/RoiCalculator";
import { analyzeProduct } from "@/lib/analyze";
import { getOpportunityFeed } from "@/lib/demo-data";
import { verdictTone, saturationTone } from "@/components/ui/colors";
import { formatCompact, formatPct } from "@/lib/utils";

const sample = analyzeProduct("LED Face Mask");
const feedPreview = getOpportunityFeed().slice(0, 4);

export default function LandingPage() {
  return (
    <main>
      {/* Nav */}
      <header className="sticky top-0 z-50 border-b border-white/5 bg-base-900/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <Logo />
          <nav className="hidden items-center gap-8 text-sm text-ink-muted md:flex">
            <a href="#how" className="transition hover:text-ink">How it works</a>
            <a href="#features" className="transition hover:text-ink">Features</a>
            <a href="#pricing" className="transition hover:text-ink">Pricing</a>
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/login"><Button variant="ghost" size="sm">Log in</Button></Link>
            <Link href="/signup"><Button size="sm">Start free</Button></Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative mx-auto max-w-6xl px-5 pb-10 pt-16 md:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
          <div className="animate-rise">
            <Badge tone="brand" className="mb-5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute h-full w-full animate-pulseDot rounded-full bg-signal" />
                <span className="h-1.5 w-1.5 rounded-full bg-signal" />
              </span>
              Live product intelligence
            </Badge>
            <h1 className="font-display text-[2.7rem] font-semibold leading-[1.05] tracking-tight text-ink md:text-[3.6rem]">
              Find winning products
              <br />
              <span className="grad-text">before they saturate.</span>
            </h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-muted">
              Score any product on demand, margin, trend and competition in seconds. Scan competitors, surface rising
              niches, and generate the marketing to sell them — one workspace instead of six tools.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link href="/signup"><Button size="lg">Analyze a product free <ArrowRight size={18} /></Button></Link>
              <Link href="/analyzer"><Button variant="secondary" size="lg">See it live</Button></Link>
            </div>
            <p className="mt-4 text-sm text-ink-faint">No card required · 3 free analyses · cancel anytime</p>
          </div>

          {/* Live sample score card — the signature element */}
          <Card className="animate-rise p-6 [animation-delay:120ms] md:p-7">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <div className="text-sm text-ink-faint">Sample analysis</div>
                <div className="font-display text-lg font-semibold text-ink">{sample.displayName}</div>
              </div>
              <Badge tone={verdictTone(sample.scores.verdict)}>{sample.scores.verdict}</Badge>
            </div>
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center">
              <ScoreRing score={sample.scores.opportunity} sublabel={sample.category} />
              <div className="w-full flex-1">
                <ScoreBars
                  items={[
                    { label: "Demand", value: sample.scores.demand },
                    { label: "Margin", value: sample.scores.margin },
                    { label: "Trend", value: sample.scores.trend },
                    { label: "Low competition", value: sample.scores.competitionAdvantage },
                  ]}
                />
              </div>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-3 border-t border-white/8 pt-4 text-center">
              <Stat k={`${formatCompact(sample.signals.searchVolume)}`} v="searches/mo" />
              <Stat k={formatPct(sample.signals.socialMentionsGrowth)} v="social 30d" tone="up" />
              <Stat k={`${Math.round(sample.economics.grossMargin * 100)}%`} v="gross margin" />
            </div>
          </Card>
        </div>

        {/* trust strip */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-sm text-ink-faint">
          <span>Built for</span>
          <span className="font-medium text-ink-muted">Shopify sellers</span>
          <span className="font-medium text-ink-muted">Dropshippers</span>
          <span className="font-medium text-ink-muted">Amazon FBA</span>
          <span className="font-medium text-ink-muted">DTC brands</span>
          <span className="font-medium text-ink-muted">Marketing agencies</span>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="mx-auto max-w-6xl px-5 py-20">
        <SectionHead eyebrow="The workflow" title="From idea to launch-ready in four steps" />
        <div className="grid gap-4 md:grid-cols-4">
          {[
            { n: "01", icon: Target, t: "Drop in a product", d: "A name, a product link, or a competitor store URL. We detect the type automatically." },
            { n: "02", icon: Gauge, t: "Get the score", d: "A weighted 0–100 verdict across demand, margin, trend and competition." },
            { n: "03", icon: Radar, t: "Read the market", d: "Why it's good or bad, who's already winning, and where the gaps are." },
            { n: "04", icon: Wand2, t: "Generate the ads", d: "TikTok hooks, ad copy, descriptions and emails tuned to the niche." },
          ].map((s) => (
            <Card key={s.n} className="p-5">
              <div className="mb-4 flex items-center justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-500/12 text-brand-200">
                  <s.icon size={19} />
                </span>
                <span className="num text-sm text-ink-faint">{s.n}</span>
              </div>
              <h3 className="font-display text-base font-semibold text-ink">{s.t}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{s.d}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-6xl px-5 py-20">
        <SectionHead
          eyebrow="What's inside"
          title="A research engine, not another chatbot"
          sub="Every output is computed from market signals, then explained — so you act on data, not vibes."
        />
        <div className="grid gap-4 md:grid-cols-3">
          <Feature icon={Compass} title="Opportunity Finder" body="A ranked feed of rising products with low competition and strong margins — surfaced before the niche fills in." big />
          <Feature icon={Gauge} title="Product Analyzer" body="Score any product and get a full breakdown: economics, SWOT, risks and concrete next steps." />
          <Feature icon={Store} title="Competitor Scanner" body="Paste a store URL for a revenue read, bestsellers, positioning and a clean SWOT." />
          <Feature icon={LineChart} title="Trend Discovery" body="Track momentum across niches and catch products on the way up, not the way down." />
          <Feature icon={Wand2} title="Marketing Generator" body="50 TikTok hooks, ad copy, descriptions and full email sequences in one click." />
          <Feature icon={Zap} title="Alerts & Automation" body="Get pinged when a product crosses your score threshold or a competitor moves." />
        </div>
      </section>

      {/* Opportunity preview */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <SectionHead eyebrow="Opportunity Finder" title="This week's rising products" sub="A live sample of the ranked feed, scored by the same engine you'll use." />
        <div className="grid gap-3 sm:grid-cols-2">
          {feedPreview.map((p) => (
            <Card key={p.displayName} className="glass-hover flex items-center gap-4 p-4">
              <ScoreRing score={p.scores.opportunity} size={64} stroke={6} label="" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="truncate font-medium text-ink">{p.displayName}</h3>
                  <Badge tone={verdictTone(p.scores.verdict)}>{p.scores.verdict}</Badge>
                </div>
                <p className="mt-0.5 text-xs text-ink-faint">{p.category}</p>
                <div className="mt-2 flex items-center gap-4 text-xs text-ink-muted">
                  <span className="num">{formatCompact(p.signals.searchVolume)} searches</span>
                  <span className="num text-verdict-strong">{formatPct(p.signals.searchGrowth)}</span>
                  <Badge tone={saturationTone(p.scores.saturation)}>{p.scores.saturation} sat.</Badge>
                </div>
              </div>
              <Sparkline data={p.trend12w} />
            </Card>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/signup"><Button>Unlock the full feed <ArrowRight size={18} /></Button></Link>
        </div>
      </section>

      {/* ROI */}
      <section className="mx-auto max-w-5xl px-5 py-20">
        <SectionHead eyebrow="The math" title="What better research is worth" sub="Drag the sliders. Most sellers clear the subscription cost in saved time alone." />
        <RoiCalculator />
      </section>

      {/* Pricing */}
      <section id="pricing" className="mx-auto max-w-6xl px-5 py-20">
        <SectionHead eyebrow="Pricing" title="Start free. Upgrade when it pays for itself." />
        <div className="grid gap-4 md:grid-cols-3">
          <PriceCard
            name="Free"
            price="$0"
            blurb="Kick the tires on a few products."
            features={["3 product analyses / month", "Opportunity Finder preview", "Basic marketing assets"]}
            cta="Start free"
          />
          <PriceCard
            name="Pro"
            price="$29"
            blurb="For sellers shipping products every week."
            highlight
            features={[
              "Unlimited analyses",
              "Full Opportunity Finder feed",
              "Competitor Scanner + SWOT",
              "Trend Discovery",
              "50 hooks + full marketing packs",
              "Score & competitor alerts",
            ]}
            cta="Start 7-day trial"
          />
          <PriceCard
            name="Scale"
            price="$79"
            blurb="For agencies and teams."
            features={["Everything in Pro", "5 team seats", "Saved dashboards & exports", "Priority data refresh", "API access (on request)"]}
            cta="Start trial"
          />
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <SectionHead eyebrow="Operators" title="Why sellers switch" />
        <div className="grid gap-4 md:grid-cols-3">
          <Quote name="Maya R." role="Shopify dropshipper" text="I stopped guessing. The score tells me in seconds whether something's worth a test — I've cut my dead-end products in half." />
          <Quote name="Devin K." role="DTC founder" text="The competitor scan paid for itself on day one. Found two upsells my biggest rival was missing and shipped them that week." />
          <Quote name="Sara L." role="Media buyer, agency" text="Fifty hooks per product means my creative team never starts from a blank page. The whole pipeline is faster." />
        </div>
        <p className="mt-4 text-center text-xs text-ink-faint">Illustrative testimonials for this demo build.</p>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-5 py-20">
        <SectionHead eyebrow="Questions" title="Good to know" />
        <div className="space-y-3">
          <Faq q="Where does the data come from?" a="The scoring engine combines demand, margin, trend and competition signals into one weighted verdict. This demo ships with deterministic sample data; connect live trend, marketplace and ad-intelligence providers to run it on real-time signals." />
          <Faq q="How is the Opportunity Score calculated?" a="A transparent weighted model: 35% demand, 25% margin, 20% trend momentum, 20% competition advantage. You can see every sub-score behind the headline number." />
          <Faq q="Do I need any setup to try it?" a="No. Sign up with any email and you're in — every feature runs immediately on sample data." />
          <Faq q="Can I cancel anytime?" a="Yes. Plans are month-to-month with no lock-in, and the free tier never expires." />
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-5 pb-24">
        <Card className="relative overflow-hidden p-10 text-center md:p-14">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-brand-500/15 to-transparent" />
          <Sparkles className="mx-auto mb-4 text-brand-300" size={26} />
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink md:text-4xl">
            Stop scrolling for products. Start scoring them.
          </h2>
          <p className="mx-auto mt-3 max-w-md text-ink-muted">Your first three analyses are free. See a real verdict in under a minute.</p>
          <Link href="/signup" className="mt-7 inline-block"><Button size="lg">Get started free <ArrowRight size={18} /></Button></Link>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-ink-faint md:flex-row">
          <Logo />
          <p>© {new Date().getFullYear()} ProductPulse AI — demo build.</p>
          <div className="flex gap-6">
            <a href="#features" className="hover:text-ink-muted">Features</a>
            <a href="#pricing" className="hover:text-ink-muted">Pricing</a>
            <Link href="/login" className="hover:text-ink-muted">Log in</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}

function Stat({ k, v, tone }: { k: string; v: string; tone?: "up" }) {
  return (
    <div>
      <div className={`num text-base font-semibold ${tone === "up" ? "text-verdict-strong" : "text-ink"}`}>{k}</div>
      <div className="text-xs text-ink-faint">{v}</div>
    </div>
  );
}

function SectionHead({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="mb-10 max-w-2xl">
      <div className="eyebrow mb-3">{eyebrow}</div>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-ink md:text-[2.5rem] md:leading-[1.1]">{title}</h2>
      {sub && <p className="mt-3 text-ink-muted">{sub}</p>}
    </div>
  );
}

function Feature({ icon: Icon, title, body, big }: { icon: any; title: string; body: string; big?: boolean }) {
  return (
    <Card className={`glass-hover p-6 ${big ? "md:row-span-1 ring-1 ring-brand-400/20" : ""}`}>
      <span className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-brand-500/12 text-brand-200">
        <Icon size={20} />
      </span>
      <h3 className="font-display text-lg font-semibold text-ink">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-muted">{body}</p>
    </Card>
  );
}

function PriceCard({
  name,
  price,
  blurb,
  features,
  cta,
  highlight,
}: {
  name: string;
  price: string;
  blurb: string;
  features: string[];
  cta: string;
  highlight?: boolean;
}) {
  return (
    <Card className={`relative p-7 ${highlight ? "ring-2 ring-brand-400/50 shadow-lift" : ""}`}>
      {highlight && (
        <span className="absolute -top-3 left-7 rounded-full bg-brand-500 px-3 py-0.5 text-xs font-medium text-white shadow-glow">
          Most popular
        </span>
      )}
      <h3 className="font-display text-lg font-semibold text-ink">{name}</h3>
      <div className="mt-3 flex items-baseline gap-1">
        <span className="num text-4xl font-semibold text-ink">{price}</span>
        <span className="text-sm text-ink-faint">/mo</span>
      </div>
      <p className="mt-2 text-sm text-ink-muted">{blurb}</p>
      <ul className="mt-6 space-y-2.5">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-sm text-ink-muted">
            <Check size={16} className="mt-0.5 shrink-0 text-verdict-strong" />
            {f}
          </li>
        ))}
      </ul>
      <Link href="/signup" className="mt-7 block">
        <Button variant={highlight ? "primary" : "secondary"} className="w-full">{cta}</Button>
      </Link>
    </Card>
  );
}

function Quote({ name, role, text }: { name: string; role: string; text: string }) {
  return (
    <Card className="p-6">
      <p className="text-[0.95rem] leading-relaxed text-ink">“{text}”</p>
      <div className="mt-5 flex items-center gap-3">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-500/15 text-sm font-semibold text-brand-200">
          {name[0]}
        </span>
        <div>
          <div className="text-sm font-medium text-ink">{name}</div>
          <div className="text-xs text-ink-faint">{role}</div>
        </div>
      </div>
    </Card>
  );
}

function Faq({ q, a }: { q: string; a: string }) {
  return (
    <details className="group glass rounded-xl p-5 [&_summary]:cursor-pointer">
      <summary className="flex list-none items-center justify-between font-medium text-ink">
        {q}
        <span className="text-ink-faint transition group-open:rotate-45">+</span>
      </summary>
      <p className="mt-3 text-sm leading-relaxed text-ink-muted">{a}</p>
    </details>
  );
}
