"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next") || "/dashboard";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(targetEmail?: string) {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: targetEmail ?? email }),
      });
      if (!res.ok) throw new Error();
      router.push(next);
      router.refresh();
    } catch {
      setError("Couldn't sign you in. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="w-full">
      <div className="space-y-3">
        <div>
          <label className="mb-1.5 block text-sm text-ink-muted">Email</label>
          <Field
            type="email"
            placeholder="you@store.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && submit()}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm text-ink-muted">Password</label>
          <Field
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && submit()}
          />
          {mode === "login" && (
            <Link href="/login" className="mt-1.5 block text-right text-xs text-ink-faint hover:text-ink-muted">
              Forgot password?
            </Link>
          )}
        </div>
      </div>

      {error && <p className="mt-3 text-sm text-verdict-weak">{error}</p>}

      <Button className="mt-5 w-full" disabled={loading} onClick={() => submit()}>
        {loading ? "Signing in…" : mode === "login" ? "Log in" : "Create account"}
        {!loading && <ArrowRight size={18} />}
      </Button>

      <div className="my-4 flex items-center gap-3 text-xs text-ink-faint">
        <span className="h-px flex-1 bg-white/8" /> or <span className="h-px flex-1 bg-white/8" />
      </div>

      <Button variant="secondary" className="w-full" disabled={loading} onClick={() => submit("google-user@gmail.com")}>
        <GoogleMark /> Continue with Google
      </Button>

      <button
        onClick={() => submit("demo@productpulse.ai")}
        disabled={loading}
        className="mt-3 w-full rounded-xl border border-dashed border-brand-400/30 bg-brand-500/[0.06] py-2.5 text-sm text-brand-200 transition hover:bg-brand-500/10 disabled:opacity-50"
      >
        Skip — explore the demo instantly →
      </button>

      <p className="mt-6 text-center text-sm text-ink-faint">
        {mode === "login" ? (
          <>New here? <Link href="/signup" className="text-brand-200 hover:underline">Create an account</Link></>
        ) : (
          <>Already have an account? <Link href="/login" className="text-brand-200 hover:underline">Log in</Link></>
        )}
      </p>
    </div>
  );
}

function GoogleMark() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden>
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.06l3.66 2.84C6.71 7.3 9.14 5.38 12 5.38z" />
    </svg>
  );
}
