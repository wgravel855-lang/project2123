import { cn } from "@/lib/utils";
import type { InputHTMLAttributes } from "react";

export function Field({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-11 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 text-[0.95rem] text-ink placeholder:text-ink-faint outline-none transition focus:border-brand-400/60 focus:bg-white/[0.06] focus:ring-2 focus:ring-brand-400/30",
        className
      )}
      {...props}
    />
  );
}
