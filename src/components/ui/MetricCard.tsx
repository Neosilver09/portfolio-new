import type { Metric } from "@/content/types";
import { CountUp } from "@/components/motion/CountUp";
import { StreamText } from "@/components/motion/StreamText";

/**
 * Big mono number (counts up), label, small source line. The number, a thin
 * top bar and a soft glow (its colour reflection) take the context hue (a
 * `hue-*` class on a parent); label and source stay neutral.
 * `generated`: the number resolves from a shimmering placeholder, then counts
 * up; the source line streams in afterwards, in mono (proof strip).
 */
export function MetricCard({
  metric,
  sourceLabel,
  glass = false,
  size = "lg",
  generated = false,
}: {
  metric: Metric;
  sourceLabel: string;
  glass?: boolean;
  size?: "lg" | "md";
  generated?: boolean;
}) {
  // Long values ("40 days → 3 h") get a smaller size so they stay on one line.
  const long = metric.value.length > 8;
  const lgSize = long
    ? "text-[1.375rem] sm:text-2xl lg:text-[1.25rem] xl:text-[1.375rem]"
    : "text-[1.75rem] sm:text-[1.875rem] lg:text-[1.625rem] xl:text-[1.75rem]";
  return (
    <div
      className={`relative isolate flex h-full flex-col overflow-hidden rounded-card p-5 sm:p-6 ${
        glass ? "glass glass-rim" : "card"
      }`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 -z-10 h-[2px] rounded-full bg-gradient-to-r from-transparent via-hue to-transparent opacity-80"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-14 -left-10 -z-10 h-32 w-48 rounded-full"
        style={{ background: "radial-gradient(closest-side, var(--hue-soft), transparent)" }}
      />
      <CountUp
        value={metric.value}
        skeleton={generated}
        className={`whitespace-nowrap font-mono font-medium leading-tight tracking-tight text-hue-ink ${
          size === "lg" ? lgSize : long ? "text-xl" : "text-2xl"
        }`}
      />
      <p className="mt-2 text-[0.9375rem] leading-snug text-ink">{metric.label}</p>
      {metric.source && (
        <p className={`mt-auto pt-3 leading-snug text-muted ${generated ? "font-mono text-xs" : "text-xs"}`}>
          <span className="font-mono uppercase tracking-wider">{sourceLabel}</span>
          <span aria-hidden="true"> · </span>
          {generated ? <StreamText text={metric.source} delay={560} step={22} total={420} /> : metric.source}
        </p>
      )}
    </div>
  );
}
