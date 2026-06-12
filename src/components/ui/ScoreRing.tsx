import { scoreBand } from "@/lib/scoring";
import { BAND_HEX } from "./colors";

/**
 * The signature element: a circular instrument gauge for the opportunity score.
 * Pure SVG + CSS animation (no JS), colored by the semantic score band.
 */
export function ScoreRing({
  score,
  size = 168,
  stroke = 12,
  label = "Opportunity",
  sublabel,
}: {
  score: number;
  size?: number;
  stroke?: number;
  label?: string;
  sublabel?: string;
}) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const pct = Math.max(0, Math.min(100, score)) / 100;
  const target = circ * (1 - pct);
  const color = BAND_HEX[scoreBand(score)];

  return (
    <div className="relative inline-grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circ}
          className="animate-gaugeIn"
          style={
            {
              filter: `drop-shadow(0 0 8px ${color}66)`,
              ["--dash-full" as string]: `${circ}`,
              ["--dash-target" as string]: `${target}`,
              strokeDashoffset: target,
            } as React.CSSProperties
          }
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div>
          <div className="num text-[2.4rem] font-semibold leading-none" style={{ color }}>
            {Math.round(score)}
          </div>
          <div className="eyebrow mt-1.5 text-[0.6rem]">{label}</div>
          {sublabel && <div className="mt-0.5 text-xs text-ink-faint">{sublabel}</div>}
        </div>
      </div>
    </div>
  );
}

export function ScoreRingMini({ score, size = 56 }: { score: number; size?: number }) {
  const stroke = 6;
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const pct = Math.max(0, Math.min(100, score)) / 100;
  const color = BAND_HEX[scoreBand(score)];
  return (
    <div className="relative inline-grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={circ * (1 - pct)}
        />
      </svg>
      <span className="num absolute text-sm font-semibold" style={{ color }}>
        {Math.round(score)}
      </span>
    </div>
  );
}
