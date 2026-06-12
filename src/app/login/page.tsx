import { Suspense } from "react";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Card } from "@/components/ui/Card";
import { AuthForm } from "@/components/landing/AuthForm";

export default function LoginPage() {
  return <AuthShell title="Welcome back" sub="Log in to your ProductPulse workspace." mode="login" />;
}

function AuthShell({ title, sub, mode }: { title: string; sub: string; mode: "login" | "signup" }) {
  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col justify-center px-6 py-12 sm:px-12">
        <div className="mx-auto w-full max-w-sm">
          <Link href="/" className="inline-block"><Logo /></Link>
          <h1 className="mt-10 font-display text-3xl font-semibold tracking-tight text-ink">{title}</h1>
          <p className="mt-2 text-ink-muted">{sub}</p>
          <Card className="mt-7 p-6">
            <Suspense fallback={<div className="h-72" />}>
              <AuthForm mode={mode} />
            </Suspense>
          </Card>
        </div>
      </div>
      <aside className="relative hidden overflow-hidden border-l border-white/5 lg:block">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-700/30 via-base-800 to-base-900" />
        <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_70%_30%,rgba(124,108,246,0.5),transparent_45%)]" />
        <div className="relative flex h-full flex-col justify-center px-14">
          <div className="eyebrow mb-4">Why operators choose us</div>
          <p className="font-display text-2xl font-medium leading-snug text-ink">
            “The score tells me in seconds whether a product is worth a test. I&apos;ve cut my dead-end products in half.”
          </p>
          <div className="mt-6 text-sm text-ink-muted">Maya R. — Shopify dropshipper</div>
          <div className="mt-12 grid grid-cols-3 gap-6">
            <KpiStat k="35%" v="weight on demand" />
            <KpiStat k="0–100" v="opportunity score" />
            <KpiStat k="50" v="hooks per product" />
          </div>
        </div>
      </aside>
    </main>
  );
}

function KpiStat({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <div className="num text-2xl font-semibold text-ink">{k}</div>
      <div className="mt-1 text-xs text-ink-faint">{v}</div>
    </div>
  );
}
