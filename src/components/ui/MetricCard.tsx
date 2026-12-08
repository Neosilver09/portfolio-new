import type { Metric } from "@/content/types";
import { CountUp } from "@/components/motion/CountUp";

/** Big mono number (counts up), label, tiny source line. */
export function MetricCard({
  metric,
  sourceLabel,
  glass = true,
  size = "lg",
}: {
  metric: Metric;
  sourceLabel: string;
  glass?: boolean;
  size?: "lg" | "md";
}) {
  // Long values ("40 days → 3 h") get a smaller size so they stay on one line.
  const long = metric.value.length > 8;
  const lgSize = long
    ? "text-[1.375rem] sm:text-2xl lg:text-[1.25rem] xl:text-[1.375rem]"
    : "text-[1.75rem] sm:text-[1.875rem] lg:text-[1.625rem] xl:text-[1.75rem]";
  return (
    <div
      className={`flex h-full flex-col rounded-card p-5 sm:p-6 ${
        glass ? "glass glass-rim" : "border border-line bg-surface/80"
      }`}
    >
      <CountUp
        value={metric.value}
        className={`whitespace-nowrap font-mono font-medium leading-tight tracking-tight text-ink ${
          size === "lg" ? lgSize : long ? "text-xl" : "text-2xl"
        }`}
      />
      <p className="mt-2 text-[0.9375rem] leading-snug text-ink">{metric.label}</p>
      {metric.source && (
        <p className="mt-auto pt-3 text-xs leading-snug text-muted">
          <span className="font-mono uppercase tracking-wider">{sourceLabel}</span>
          <span aria-hidden="true"> · </span>
          {metric.source}
        </p>
      )}
    </div>
  );
}
