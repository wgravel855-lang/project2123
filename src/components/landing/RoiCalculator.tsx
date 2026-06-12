"use client";

import { useMemo, useState } from "react";
import { Card } from "@/components/ui/Card";
import { formatCurrency } from "@/lib/utils";

function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  suffix = "",
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  suffix?: string;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <label className="text-sm text-ink-muted">{label}</label>
        <span className="num text-sm font-semibold text-ink">
          {value}
          {suffix}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-brand-500 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-brand-400 [&::-webkit-slider-thumb]:shadow-glow"
      />
    </div>
  );
}

export function RoiCalculator() {
  const [hours, setHours] = useState(8);
  const [rate, setRate] = useState(40);
  const [tests, setTests] = useState(6);
  const [winRate, setWinRate] = useState(15);

  const result = useMemo(() => {
    // Manual research ≈ hours/week; the tool reclaims ~80% of it.
    const weeklyTimeSaved = hours * 0.8;
    const monthlyTimeValue = weeklyTimeSaved * 4.3 * rate;
    // Fewer dead-end product tests at ~$120 wasted spend each.
    const avoidedTests = tests * 4.3 * (1 - winRate / 100) * 0.45;
    const monthlyTestSavings = avoidedTests * 120;
    const total = monthlyTimeValue + monthlyTestSavings;
    return {
      monthlyTimeValue,
      monthlyTestSavings,
      total,
      roi: Math.round(((total - 29) / 29) * 100),
    };
  }, [hours, rate, tests, winRate]);

  return (
    <Card className="grid gap-8 p-6 md:grid-cols-2 md:p-8">
      <div className="space-y-6">
        <Slider label="Hours/week on product research" value={hours} min={1} max={30} onChange={setHours} suffix="h" />
        <Slider label="Your time is worth" value={rate} min={15} max={150} step={5} suffix="/h" onChange={setRate} />
        <Slider label="Products you test per week" value={tests} min={1} max={25} onChange={setTests} />
        <Slider label="Current win rate" value={winRate} min={2} max={40} onChange={setWinRate} suffix="%" />
      </div>
      <div className="flex flex-col justify-between rounded-xl border border-brand-400/20 bg-brand-500/[0.06] p-6">
        <div className="space-y-4">
          <div className="flex items-baseline justify-between">
            <span className="text-sm text-ink-muted">Time reclaimed</span>
            <span className="num font-semibold text-ink">{formatCurrency(result.monthlyTimeValue)}/mo</span>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-sm text-ink-muted">Wasted ad spend avoided</span>
            <span className="num font-semibold text-ink">{formatCurrency(result.monthlyTestSavings)}/mo</span>
          </div>
          <div className="h-px bg-white/10" />
          <div className="flex items-baseline justify-between">
            <span className="text-sm font-medium text-ink">Estimated value</span>
            <span className="num text-2xl font-semibold text-verdict-strong">{formatCurrency(result.total)}/mo</span>
          </div>
        </div>
        <p className="mt-6 text-sm text-ink-muted">
          On the <span className="text-ink">$29/mo</span> Pro plan, that&apos;s an estimated{" "}
          <span className="num font-semibold text-brand-200">{result.roi.toLocaleString()}% ROI</span>. Estimates are
          illustrative, not guarantees.
        </p>
      </div>
    </Card>
  );
}
