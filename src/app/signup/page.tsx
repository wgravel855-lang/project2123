import { Suspense } from "react";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Card } from "@/components/ui/Card";
import { AuthForm } from "@/components/landing/AuthForm";
import { Check } from "lucide-react";

export default function SignupPage() {
  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col justify-center px-6 py-12 sm:px-12">
        <div className="mx-auto w-full max-w-sm">
          <Link href="/" className="inline-block"><Logo /></Link>
          <h1 className="mt-10 font-display text-3xl font-semibold tracking-tight text-ink">Create your account</h1>
          <p className="mt-2 text-ink-muted">Start with 3 free analyses. No card required.</p>
          <Card className="mt-7 p-6">
            <Suspense fallback={<div className="h-72" />}>
              <AuthForm mode="signup" />
            </Suspense>
          </Card>
        </div>
      </div>
      <aside className="relative hidden overflow-hidden border-l border-white/5 lg:block">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-700/30 via-base-800 to-base-900" />
        <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_30%_30%,rgba(34,211,238,0.35),transparent_45%)]" />
        <div className="relative flex h-full flex-col justify-center px-14">
          <div className="eyebrow mb-5">Everything, free to try</div>
          <ul className="space-y-4">
            {["Score any product 0–100","Full opportunity feed","Competitor SWOT scans","50 marketing hooks per product","Trend momentum tracking"].map((f) => (
              <li key={f} className="flex items-center gap-3 text-ink">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-verdict-strong/15 text-verdict-strong"><Check size={14} /></span>
                {f}
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </main>
  );
}
