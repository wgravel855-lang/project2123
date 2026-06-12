"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Compass,
  Gauge,
  LayoutDashboard,
  LineChart,
  Store,
  Bell,
  Settings,
  Wand2,
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/opportunities", label: "Opportunity Finder", icon: Compass },
  { href: "/analyzer", label: "Product Analyzer", icon: Gauge },
  { href: "/marketing", label: "Marketing Generator", icon: Wand2 },
  { href: "/competitors", label: "Competitor Scanner", icon: Store },
  { href: "/trends", label: "Trend Discovery", icon: LineChart },
  { href: "/alerts", label: "Alerts", icon: Bell },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-white/5 bg-base-900/60 px-3 py-5 lg:flex">
      <Link href="/dashboard" className="px-2"><Logo /></Link>
      <nav className="mt-7 flex-1 space-y-1">
        {NAV.map((item) => {
          const active = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition",
                active ? "bg-brand-500/12 text-ink" : "text-ink-muted hover:bg-white/5 hover:text-ink"
              )}
            >
              <item.icon size={18} className={active ? "text-brand-300" : "text-ink-faint group-hover:text-ink-muted"} />
              {item.label}
              {active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-brand-400" />}
            </Link>
          );
        })}
      </nav>
      <div className="mt-4 rounded-xl border border-brand-400/20 bg-brand-500/[0.07] p-4">
        <div className="text-sm font-medium text-ink">Pro trial active</div>
        <p className="mt-1 text-xs text-ink-muted">Unlimited analyses unlocked.</p>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-[62%] rounded-full bg-gradient-to-r from-brand-400 to-signal" />
        </div>
        <p className="mt-2 text-xs text-ink-faint">5 days left</p>
      </div>
    </aside>
  );
}
