"use client";

import { useRef } from "react";
import { useInView } from "motion/react";
import type { Locale } from "@/content/types";
import { ROADSTER_RUNS, type RoadsterRunId } from "./data";
import { useReduced } from "./hooks";
import { CHART_STRINGS } from "./strings";
import { TireLoadPlot } from "./TireLoadPlot";

const SEQUENCE: RoadsterRunId[] = ["RUN-0001", "RUN-0002", "RUN-0003", "RUN-0004"];

export function TireLoadChart({ lang }: { lang: Locale }) {
  const t = CHART_STRINGS[lang].tire;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reduced = useReduced();
  const base = ROADSTER_RUNS["RUN-0001"].tireLoadN! / 1000;
  const slots = SEQUENCE.map((id) => ({ n: ROADSTER_RUNS[id].n, run: ROADSTER_RUNS[id], change: t.changes[id] }));
  return (
    <div ref={ref} className="mx-auto w-full max-w-[720px]">
      <div className="sm:hidden">
        <TireLoadPlot lang={lang} slots={slots} show={inView || reduced} compact baselineKN={base} />
      </div>
      <div className="hidden sm:block">
        <TireLoadPlot lang={lang} slots={slots} show={inView || reduced} baselineKN={base} />
      </div>
    </div>
  );
}
