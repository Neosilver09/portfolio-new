"use client";

import { useId, useRef } from "react";
import { motion, useInView } from "motion/react";
import type { Locale } from "@/content/types";
import { DOE } from "./data";
import { EASE_OUT, useReduced } from "./hooks";
import { CountUp } from "./anim";
import { CHART_STRINGS } from "./strings";

const CELL = 6;
const GAP_X = 18;
const SW = DOE.teamConfigs * CELL * 2 + GAP_X; // two tactic blocks side by side
const SH = DOE.windConfigs * CELL;

function Card({ title, children, factor }: { title: string; children: React.ReactNode; factor: string }) {
  return (
    <div className="flex flex-col rounded-2xl border border-line bg-surface p-4">
      <div className="mb-3 flex items-baseline justify-between gap-2">
        <span className="font-mono text-xs uppercase tracking-[0.12em] text-muted">{title}</span>
        <span className="font-mono text-sm font-medium text-ink">{factor}</span>
      </div>
      {children}
    </div>
  );
}

export function DoeChart({ lang }: { lang: Locale }) {
  const t = CHART_STRINGS[lang].doe;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const reduced = useReduced();
  const show = inView || reduced;
  const d = reduced ? 0 : 1.2;
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");

  const appear = (i: number) => ({
    initial: { opacity: 0, y: 6 },
    animate: { opacity: show ? 1 : 0, y: show ? 0 : 6 },
    transition: { duration: d * 0.45, delay: d * 0.18 * i, ease: EASE_OUT },
  });

  return (
    <div ref={ref} className="w-full font-sans" role="group" aria-label={t.aria}>
      <div className="grid gap-3 md:grid-cols-[1.5fr_1fr_1fr]">
        <motion.div {...appear(0)}>
          <Card title={t.teams} factor={`${DOE.teamConfigs}`}>
            <table className="w-full table-fixed border-collapse text-xs">
              <thead>
                <tr>
                  <th className="w-[22%] pb-1.5 text-left font-normal text-muted" scope="col">
                    <span className="sr-only">{t.size}</span>
                  </th>
                  {DOE.agents.map((a) => (
                    <th key={a.key} scope="col" className="pb-1.5 text-center align-bottom font-normal leading-tight text-muted">
                      {t.agents[a.key]}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="font-mono">
                {(["small", "medium", "large"] as const).map((sz) => (
                  <tr key={sz} className="border-t border-line">
                    <th scope="row" className="py-1 text-left font-sans font-normal text-muted">
                      {t.sizes[sz]}
                    </th>
                    {DOE.agents.map((a) => (
                      <td key={a.key} className="py-1 text-center text-ink">
                        {a[sz]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-2.5 text-xs leading-snug text-muted">{t.teamsNote}</p>
          </Card>
        </motion.div>

        <motion.div {...appear(1)}>
          <Card title={t.tactics} factor={`× ${DOE.tactics}`}>
            <ul className="space-y-2">
              {t.tacticNames.map((n) => (
                <li key={n} className="flex items-center gap-2.5 rounded-xl bg-paper px-3 py-2 text-sm text-ink">
                  <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0" aria-hidden="true">
                    <circle cx="10" cy="10" r="7.5" fill="none" stroke="var(--color-accent)" strokeDasharray="2.5 2" />
                    <circle cx="10" cy="10" r="2.2" fill="var(--color-accent)" />
                  </svg>
                  {n}
                </li>
              ))}
            </ul>
            <p className="mt-2.5 text-xs leading-snug text-muted">{t.tacticsNote(DOE.alternatives)}</p>
          </Card>
        </motion.div>

        <motion.div {...appear(2)}>
          <Card title={t.wind} factor={`× ${DOE.windConfigs}`}>
            <div className="flex items-center gap-3">
              <svg viewBox="0 0 64 64" className="h-16 w-16 shrink-0" aria-hidden="true">
                {Array.from({ length: DOE.windSpeeds * DOE.windDirections }, (_, i) => (
                  <rect
                    key={i}
                    x={(i % DOE.windDirections) * 16 + 2}
                    y={Math.floor(i / DOE.windDirections) * 16 + 2}
                    width={12}
                    height={12}
                    rx={3}
                    fill="var(--color-ink)"
                    opacity={0.18 + 0.2 * Math.floor(i / DOE.windDirections)}
                  />
                ))}
              </svg>
              <p className="text-xs leading-snug text-muted">{t.windNote(DOE.windSpeeds, DOE.windDirections)}</p>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* equation */}
      <motion.div
        {...appear(3)}
        className="mt-5 flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1 font-mono text-ink"
      >
        <span className="text-lg">{DOE.teamConfigs}</span>
        <span className="text-muted">×</span>
        <span className="text-lg">{DOE.tactics}</span>
        <span className="text-muted">×</span>
        <span className="text-lg">{DOE.windConfigs}</span>
        <span className="text-muted">=</span>
        <span className="font-serif text-4xl tracking-tight">
          <CountUp value={DOE.runs} lang={lang} start={show} delay={d * 0.6} />
        </span>
        <span className="text-sm text-muted">{t.runs}</span>
      </motion.div>

      {/* one square per run */}
      <div className="mt-4">
        {/* Labels in HTML, so they stay readable when the grid shrinks on phones. */}
        <div
          className="mb-1.5 grid text-xs leading-snug text-muted"
          style={{ gridTemplateColumns: `${DOE.teamConfigs * CELL}fr ${GAP_X}fr ${DOE.teamConfigs * CELL}fr` }}
        >
          {[0, 1].map((k) => (
            <span key={k} style={{ gridColumn: k === 0 ? 1 : 3 }}>
              {t.tacticNames[k]} · {DOE.teamConfigs} × {DOE.windConfigs}
            </span>
          ))}
        </div>
        <svg viewBox={`0 0 ${SW} ${SH}`} width="100%" className="block h-auto" aria-hidden="true">
          <defs>
            <pattern id={`doe-cell-${uid}`} width={CELL} height={CELL} patternUnits="userSpaceOnUse">
              <rect x={0.6} y={0.6} width={CELL - 1.2} height={CELL - 1.2} rx={1} fill="var(--color-accent)" opacity={0.75} />
            </pattern>
            <pattern id={`doe-cell2-${uid}`} width={CELL} height={CELL} patternUnits="userSpaceOnUse">
              <rect x={0.6} y={0.6} width={CELL - 1.2} height={CELL - 1.2} rx={1} fill="var(--color-ink)" opacity={0.55} />
            </pattern>
            <clipPath id={`doe-reveal-${uid}`}>
              <motion.rect
                x={0}
                y={0}
                height={SH}
                initial={{ width: 0 }}
                animate={{ width: show ? SW : 0 }}
                transition={{ duration: d * 1.4, delay: d * 0.7, ease: "linear" }}
              />
            </clipPath>
          </defs>
          {[0, 1].map((k) => {
            const x0 = k * (DOE.teamConfigs * CELL + GAP_X);
            return (
              <g key={k}>
                <rect x={x0} y={0} width={DOE.teamConfigs * CELL} height={SH} fill="var(--color-line)" opacity={0.5} rx={2} />
                <rect
                  x={x0}
                  y={0}
                  width={DOE.teamConfigs * CELL}
                  height={SH}
                  fill={k === 0 ? `url(#doe-cell-${uid})` : `url(#doe-cell2-${uid})`}
                  clipPath={`url(#doe-reveal-${uid})`}
                />
              </g>
            );
          })}
        </svg>
        <p className="mt-2 font-mono text-xs text-muted">{t.legend(DOE.teamConfigs, DOE.windConfigs)}</p>
      </div>
    </div>
  );
}
