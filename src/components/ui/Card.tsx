import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("glass rounded-2xl", className)} {...props} />;
}

export function Badge({
  tone = "neutral",
  className,
  children,
}: {
  tone?: "neutral" | "brand" | "strong" | "good" | "mid" | "weak" | "avoid";
  className?: string;
  children: React.ReactNode;
}) {
  const tones: Record<string, string> = {
    neutral: "bg-white/5 text-ink-muted border-white/10",
    brand: "bg-brand-500/15 text-brand-200 border-brand-400/30",
    strong: "bg-verdict-strong/15 text-verdict-strong border-verdict-strong/30",
    good: "bg-verdict-good/15 text-verdict-good border-verdict-good/30",
    mid: "bg-verdict-mid/15 text-verdict-mid border-verdict-mid/30",
    weak: "bg-verdict-weak/15 text-verdict-weak border-verdict-weak/30",
    avoid: "bg-verdict-avoid/15 text-verdict-avoid border-verdict-avoid/30",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
