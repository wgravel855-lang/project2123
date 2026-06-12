"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { LogOut, Menu, Search, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import type { DemoUser } from "@/lib/auth";

const MOBILE_NAV = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/opportunities", label: "Opportunity Finder" },
  { href: "/analyzer", label: "Product Analyzer" },
  { href: "/marketing", label: "Marketing Generator" },
  { href: "/competitors", label: "Competitor Scanner" },
  { href: "/trends", label: "Trend Discovery" },
  { href: "/alerts", label: "Alerts" },
  { href: "/settings", label: "Settings" },
];

export function Topbar({ user }: { user: DemoUser }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-base-900/70 backdrop-blur-xl">
      <div className="flex h-16 items-center justify-between gap-4 px-4 md:px-6">
        <div className="flex items-center gap-3">
          <button onClick={() => setOpen(true)} className="grid h-9 w-9 place-items-center rounded-lg text-ink-muted hover:bg-white/5 lg:hidden">
            <Menu size={20} />
          </button>
          <div className="hidden items-center gap-2 rounded-xl border border-white/8 bg-white/[0.03] px-3 py-2 text-sm text-ink-faint sm:flex">
            <Search size={15} />
            <Link href="/analyzer" className="hover:text-ink-muted">Analyze a product…</Link>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden text-right sm:block">
            <div className="text-sm font-medium text-ink">{user.name}</div>
            <div className="text-xs text-ink-faint">{user.plan} plan</div>
          </div>
          <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-500/20 text-sm font-semibold text-brand-200">
            {user.name[0]?.toUpperCase()}
          </span>
          <button onClick={logout} title="Log out" className="grid h-9 w-9 place-items-center rounded-lg text-ink-muted hover:bg-white/5 hover:text-ink">
            <LogOut size={18} />
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} />
          <div className="absolute left-0 top-0 h-full w-72 border-r border-white/8 bg-base-800 p-4">
            <div className="mb-6 flex items-center justify-between">
              <Logo />
              <button onClick={() => setOpen(false)} className="text-ink-muted"><X size={20} /></button>
            </div>
            <nav className="space-y-1">
              {MOBILE_NAV.map((n) => (
                <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2.5 text-sm text-ink-muted hover:bg-white/5 hover:text-ink">
                  {n.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
