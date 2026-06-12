import { cn } from "@/lib/utils";

export function Logo({ className, withText = true }: { className?: string; withText?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="relative grid h-8 w-8 place-items-center rounded-[10px] bg-gradient-to-br from-brand-400 to-brand-700 shadow-glow">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M3 17.5L9 11l4 4 8-9" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="9" cy="11" r="1.6" fill="white" />
          <circle cx="13" cy="15" r="1.6" fill="white" />
        </svg>
      </span>
      {withText && (
        <span className="font-display text-[1.05rem] font-semibold tracking-tight text-ink">
          ProductPulse<span className="text-brand-400"> AI</span>
        </span>
      )}
    </span>
  );
}
