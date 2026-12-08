"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import type { Locale } from "@/content/types";
import { AF } from "./data";
import { EASE_OUT, useReduced } from "./hooks";
import { CountUp } from "./anim";
import { CHART_STRINGS } from "./strings";

export function BeforeAfterChart({ lang }: { lang: Locale }) {
  const t = CHART_STRINGS[lang].af;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduced = useReduced();
  const show = inView || reduced;
  const d = reduced ? 0 : 1.1;
  const beforeH = AF.personDaysPerMonth * AF.hoursPerDay; // 320
  const afterFrac = AF.afterHoursUpperBound / beforeH;
  const reduction = Math.floor((1 - afterFrac) * 100); // 99

  return (
    <div ref={ref} className="@container w-full font-sans" role="group" aria-label={t.aria}>
      <div className="grid gap-5 @md:grid-cols-[1fr_auto] @md:items-end">
        <div className="space-y-4" aria-hidden="true">
          {/* before */}
          <div>
            <div className="mb-1.5 flex items-baseline justify-between gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">{t.before}</span>
              <span className="font-mono text-xs text-ink">
                <CountUp value={AF.personDaysPerMonth} lang={lang} start={show} /> {t.personDays}
                <span className="text-muted"> ≈ {beforeH} h</span>
              </span>
            </div>
            <div className="h-7 w-full overflow-hidden rounded-md bg-paper ring-1 ring-line">
              <motion.div
                className="h-full origin-left rounded-md bg-ink/85"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: show ? 1 : 0 }}
                transition={{ duration: d, ease: EASE_OUT }}
              />
            </div>
          </div>
          {/* after */}
          <div>
            <div className="mb-1.5 flex items-baseline justify-between gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent-ink">{t.after}</span>
              <span className="font-mono text-xs text-ink">{t.underThree}</span>
            </div>
            <div className="relative h-7 w-full rounded-md bg-paper ring-1 ring-line">
              <motion.div
                className="h-full min-w-[3px] rounded-md bg-accent"
                style={{ width: `${afterFrac * 100}%` }}
                initial={{ opacity: 0 }}
                animate={{ opacity: show ? 1 : 0 }}
                transition={{ duration: d * 0.4, delay: d * 0.8 }}
              />
              <span className="absolute inset-y-0 left-3 flex items-center font-mono text-[11px] text-muted">
                {t.pipeline}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-row items-baseline gap-3 @md:flex-col @md:items-end @md:gap-1 @md:pl-4 @md:text-right">
          <div className="font-serif text-5xl leading-none tracking-tight text-ink @md:text-6xl">
            ~<CountUp value={reduction} lang={lang} start={show} delay={d * 0.3} />
            <span className="text-3xl @md:text-4xl">{t.pct}</span>
          </div>
          <div className="text-sm text-muted">{t.lessTime}</div>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-3 border-t border-line pt-4 @md:flex-row @md:items-center @md:justify-between">
        <p className="font-mono text-[11px] leading-relaxed text-muted">{t.note(AF.personDaysPerMonth, AF.hoursPerDay, beforeH)}</p>
        <motion.span
          className="inline-flex w-fit items-center gap-2 rounded-full bg-accent-soft px-3 py-1 text-sm text-accent-ink"
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: show ? 1 : 0, y: show ? 0 : 4 }}
          transition={{ duration: d * 0.5, delay: d * 1.1 }}
        >
          <span className="font-mono font-medium">{t.savingsValue(AF.savingsKEur)}</span>
          <span>{t.savings}</span>
        </motion.span>
      </div>
    </div>
  );
}
