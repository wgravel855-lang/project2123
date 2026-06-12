# ProductPulse AI

AI-powered ecommerce product research. Score any product on **demand, margin, trend and competition**, surface rising opportunities before they saturate, scan competitors, and generate launch-ready marketing — in one workspace.

Built with **Next.js 14 (App Router) · TypeScript · Tailwind CSS**.

> **Demo mode by default.** The app ships with a real, transparent scoring engine plus deterministic sample data, so it builds and deploys to Vercel with **zero environment variables**. Add keys later to switch any piece to live (see [Going live](#going-live)).

---

## Features

- **Opportunity Finder** — a ranked feed of products scored by the engine, filterable by niche and saturation.
- **Product Analyzer** — score any product name or URL; full breakdown of sub-scores, unit economics (gross margin, break-even ROAS, net per order), SWOT and concrete next steps.
- **Competitor Scanner** — paste a store URL for an estimated revenue read, bestsellers, category mix, positioning and SWOT.
- **Trend Discovery** — 12-week momentum across niches, rising vs cooling.
- **Marketing Generator** — 50 TikTok hooks, Facebook/Google ad copy, a product description, a 3-part email sequence, SEO keywords and an influencer DM.
- **Alerts** — score-threshold and competitor-move rules (UI demo).
- Demo auth, protected app shell, fully responsive, dark UI.

## The scoring engine

The headline **Opportunity Score (0–100)** is a transparent weighted model — see `src/lib/scoring.ts`:

```
Opportunity = Demand × 0.35  +  Margin × 0.25  +  Trend × 0.20  +  Competition advantage × 0.20
```

Each sub-score is computed from market signals (search volume/growth, social momentum, virality, seasonality, competing stores, ad saturation, review depth) and unit economics. The model is pure and deterministic, so the same input always yields the same verdict.

## Run locally

Requires Node 18.17+.

```bash
npm install
npm run dev
# open http://localhost:3000
```

Sign up with **any email** (or click *Skip — explore the demo*) to enter the app.

```bash
npm run build && npm start   # production build
```

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. In Vercel, **New Project → Import** the repo. Framework preset: **Next.js** (auto-detected).
3. Click **Deploy**. No environment variables are required for demo mode.

## Going live

Every external dependency sits behind a clean interface and is **optional**. Set the matching variable (see `.env.example`) and the rest of the app keeps working unchanged. The Settings page shows live demo/connected status for each.

| Capability        | Variable(s)                                   | Where to wire it                          |
| ----------------- | --------------------------------------------- | ----------------------------------------- |
| AI reasoning/copy | `OPENAI_API_KEY`                              | `src/lib/providers/ai.ts`, `src/lib/marketing.ts` |
| Auth & database   | `NEXT_PUBLIC_SUPABASE_URL`, `..._ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` | `src/lib/auth.ts`, `src/middleware.ts` |
| Billing           | `STRIPE_SECRET_KEY`, `..._PUBLISHABLE_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_PRICE_PRO` | new `src/app/api/checkout` route |
| Market data       | `DATA_PROVIDER_API_KEY`                       | `src/lib/providers/data.ts` (`getProductSignals`) |

The single most valuable upgrade is **real market data**: replace the deterministic `getProductSignals()` body with calls to your trend/marketplace/ad-intelligence providers, keep the return shape, and the scoring, UI and AI narrative all light up with live signals.

## Project structure

```
src/
  app/
    (app)/            # protected shell: dashboard, opportunities, analyzer,
                      # marketing, competitors, trends, alerts, settings
    api/              # analyze · marketing · competitor · auth
    page.tsx          # landing
    login · signup
  components/         # ui/ (ScoreRing, Card, Button…), app/ (Sidebar…), landing/
  lib/
    scoring.ts        # the weighted opportunity model
    analyze.ts        # input → signals → scores → narrative pipeline
    providers/        # data + ai (the swap-in points)
    marketing.ts · demo-data.ts · catalog.ts · auth.ts · types.ts · utils.ts
```

## Notes

This is a demo build. Revenue/score figures are illustrative estimates from sample data, not live market readings or financial guarantees. Connect real providers before relying on the numbers for spending decisions.
