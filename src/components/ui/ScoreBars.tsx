import { scoreBand } from "@/lib/scoring";
import { BAND_HEX } from "./colors";

export function ScoreBars({
  items,
}: {
  items: { label: string; value: number; hint?: string }[];
}) {
  return (
    <div className="space-y-3.5">
      {items.map((it) => {
        const color = BAND_HEX[scoreBand(it.value)];
        return (
          <div key={it.label}>
            <div className="mb-1.5 flex items-baseline justify-between">
              <span className="text-sm text-ink-muted">{it.label}</span>
              <span className="num text-sm font-semibold" style={{ color }}>
                {Math.round(it.value)}
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/[0.06]">
              <div
                className="h-full rounded-full transition-[width] duration-700"
                style={{ width: `${Math.max(3, Math.min(100, it.value))}%`, background: color, boxShadow: `0 0 10px ${color}55` }}
              />
            </div>
            {it.hint && <p className="mt-1 text-xs text-ink-faint">{it.hint}</p>}
          </div>
        );
      })}
    </div>
  );
}
