import { cookies } from "next/headers";
import { CheckCircle2, CircleDashed, Database, KeyRound, Plug, Sparkles } from "lucide-react";
import { Card, Badge } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { SESSION_COOKIE, decodeSession } from "@/lib/auth";

export default function SettingsPage() {
  const user = decodeSession(cookies().get(SESSION_COOKIE)?.value);

  // Read which integrations are wired. With none set, the app runs in demo mode.
  const integrations = [
    { key: "AI reasoning & copy", icon: Sparkles, env: "OPENAI_API_KEY", connected: !!process.env.OPENAI_API_KEY, note: "Swaps the template engine for live GPT generation." },
    { key: "Auth & database", icon: Database, env: "NEXT_PUBLIC_SUPABASE_URL", connected: !!process.env.NEXT_PUBLIC_SUPABASE_URL, note: "Replaces the demo cookie session with Supabase Auth." },
    { key: "Billing", icon: KeyRound, env: "STRIPE_SECRET_KEY", connected: !!process.env.STRIPE_SECRET_KEY, note: "Enables real subscriptions and the 7-day trial." },
    { key: "Market data", icon: Plug, env: "DATA_PROVIDER_API_KEY", connected: !!process.env.DATA_PROVIDER_API_KEY, note: "Feeds live trend, marketplace and ad signals into scoring." },
  ];

  return (
    <div className="space-y-6">
      <div>
        <div className="eyebrow mb-2">Settings</div>
        <h1 className="font-display text-2xl font-semibold tracking-tight text-ink">Workspace settings</h1>
      </div>

      <Card className="p-5">
        <h2 className="mb-4 font-display text-base font-semibold text-ink">Account</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <FieldRow label="Name" value={user?.name ?? "Demo User"} />
          <FieldRow label="Email" value={user?.email ?? "demo@productpulse.ai"} />
          <FieldRow label="Plan" value={`${user?.plan ?? "Pro"} (trial)`} />
          <FieldRow label="Member since" value="Today" />
        </div>
      </Card>

      <Card className="p-5">
        <div className="mb-1 flex items-center justify-between">
          <h2 className="font-display text-base font-semibold text-ink">Integrations</h2>
          <Badge tone="brand">Demo mode</Badge>
        </div>
        <p className="mb-4 text-sm text-ink-muted">
          Everything runs on sample data with the real scoring engine. Add the matching environment variable to switch
          any piece to live — the rest of the app keeps working unchanged.
        </p>
        <div className="space-y-2.5">
          {integrations.map((it) => (
            <div key={it.env} className="flex items-start gap-4 rounded-xl border border-white/8 bg-white/[0.02] p-4">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-500/12 text-brand-200"><it.icon size={17} /></span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-ink">{it.key}</span>
                  {it.connected ? (
                    <Badge tone="strong"><CheckCircle2 size={12} /> Connected</Badge>
                  ) : (
                    <Badge tone="neutral"><CircleDashed size={12} /> Demo</Badge>
                  )}
                </div>
                <p className="mt-1 text-xs text-ink-muted">{it.note}</p>
                <code className="num mt-1.5 inline-block rounded bg-black/30 px-2 py-0.5 text-[0.7rem] text-ink-faint">{it.env}</code>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="flex flex-col items-start justify-between gap-4 p-5 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-base font-semibold text-ink">Plan & billing</h2>
          <p className="mt-1 text-sm text-ink-muted">You&apos;re on the Pro trial — 5 days remaining. Connect Stripe to enable real billing.</p>
        </div>
        <Button variant="secondary" size="sm">Manage plan</Button>
      </Card>
    </div>
  );
}

function FieldRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/8 bg-white/[0.02] px-4 py-3">
      <div className="text-xs text-ink-faint">{label}</div>
      <div className="mt-0.5 text-sm font-medium text-ink">{value}</div>
    </div>
  );
}
