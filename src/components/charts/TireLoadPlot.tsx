"use client";

import { motion } from "motion/react";
import type { Locale } from "@/content/types";
import { TIRE_LIMIT_N, type RoadsterRun } from "./data";
import { fmt, MINUS } from "./lib";
import { EASE_OUT, useMounted, usePhone, useReduced } from "./hooks";
import { CHART_STRINGS } from "./strings";

export interface TireSlot {
  /** Run number shown under the slot. */
  n: number;
  /** The run, or null if it has not been run yet (demo). */
  run: RoadsterRun | null;
  /** Short change label, one string per line. */
  change: string[];
}

const LOWER_MAX = 30; // kN, lower segment 0..30
const UPPER_MIN = 300; // kN, upper segment 300..360
const UPPER_MAX = 360;

/**
 * Tire load at landing per run, on a broken y axis (0-30 kN and 300-360 kN),
 * with the 18 kN limit dashed. Bars grow when `show` becomes true.
 */
export function TireLoadPlot({
  lang,
  slots,
  show: showProp,
  compact = false,
  baselineKN,
}: {
  lang: Locale;
  slots: TireSlot[];
  show: boolean;
  compact?: boolean;
  /** Run 1 value, for the "-94% vs run 1" label on the last measured run. */
  baselineKN?: number;
}) {
  const t = CHART_STRINGS[lang].tire;
  const reduced = useReduced();
  // Animate from 0 only after mount, so bars present at hydration also grow.
  const mounted = useMounted();
  const show = showProp && mounted;
  // Phones: a narrower drawing so its text stays >= ~11 px once scaled, and
  // the change labels move below it as an HTML list (they would collide).
  const phone = usePhone();
  const W = phone ? 340 : compact ? 420 : 640;
  const H = phone ? 280 : compact ? 300 : 330;
  const m = { l: 44, r: 12, t: 34, b: phone ? 30 : compact ? 58 : 56 };
  const pw = W - m.l - m.r;
  const ph = H - m.t - m.b;
  const uh = ph * 0.28;
  const gap = ph * 0.1;
  const lh = ph - uh - gap;
  const upperBottom = m.t + uh;
  const lowerBottom = m.t + ph;
  const yL = (v: number) => lowerBottom - (v / LOWER_MAX) * lh;
  const yU = (v: number) => upperBottom - ((v - UPPER_MIN) / (UPPER_MAX - UPPER_MIN)) * uh;
  const sw = pw / slots.length;
  const bw = Math.min(compact ? 40 : 54, sw * 0.42);
  const cx = (i: number) => m.l + sw * (i + 0.5);
  const limitKN = TIRE_LIMIT_N / 1000;
  const fs = phone ? 12.5 : compact ? 11 : 11.5;
  const dur = reduced ? 0 : 0.9;

  const measured = slots.filter((s) => s.run?.tireLoadN != null);
  const last = measured[measured.length - 1];
  const stallSlot = slots.findIndex((s) => s.run && s.run.tireLoadN == null);

  const aria = t.aria(
    slots
      .filter((s) => s.run)
      .map((s) =>
        s.run!.tireLoadN == null
          ? t.ariaStall(s.n, s.run!.stallDeg ?? 0)
          : t.ariaRun(s.n, fmt(s.run!.tireLoadN / 1000, 1, lang)),
      )
      .join(" "),
  );

  const notes = slots.filter((s) => s.change.length > 0);

  return (
    <>
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={aria} className="block h-auto overflow-visible">
      {/* axis title */}
      <text x={m.l - 38} y={14} className="fill-muted font-mono" fontSize={fs - 0.5} letterSpacing="0.04em">
        {t.axis}
      </text>

      {/* gridlines + ticks, upper */}
      {[300, 330, 360].map((v) => (
        <g key={`u${v}`}>
          <line x1={m.l} x2={W - m.r} y1={yU(v)} y2={yU(v)} stroke="var(--color-line)" strokeWidth={1} />
          <text x={m.l - 8} y={yU(v)} dy="0.32em" textAnchor="end" className="fill-muted font-mono" fontSize={fs - 1}>
            {v}
          </text>
        </g>
      ))}
      {/* gridlines + ticks, lower */}
      {[0, 10, 20, 30].map((v) => (
        <g key={`l${v}`}>
          <line
            x1={m.l}
            x2={W - m.r}
            y1={yL(v)}
            y2={yL(v)}
            stroke={v === 0 ? "var(--color-line-strong)" : "var(--color-line)"}
            strokeWidth={1}
          />
          <text x={m.l - 8} y={yL(v)} dy="0.32em" textAnchor="end" className="fill-muted font-mono" fontSize={fs - 1}>
            {v}
          </text>
        </g>
      ))}
      {/* axis break marks */}
      {[upperBottom + gap * 0.3, upperBottom + gap * 0.7].map((y, i) => (
        <line key={i} x1={m.l - 5} x2={m.l + 5} y1={y + 3} y2={y - 3} stroke="var(--color-muted)" strokeWidth={1} />
      ))}

      {/* limit */}
      <line
        x1={m.l}
        x2={W - m.r}
        y1={yL(limitKN)}
        y2={yL(limitKN)}
        stroke="var(--color-ink)"
        strokeWidth={1.1}
        strokeDasharray="5 4"
      />
      <text
        x={stallSlot >= 0 ? cx(stallSlot) : cx(1)}
        y={yL(limitKN) + (compact ? 14 : 15)}
        textAnchor="middle"
        className="fill-ink font-mono"
        fontSize={fs - 0.5}
      >
        {t.limit}
      </text>

      {slots.map((s, i) => {
        const x = cx(i) - bw / 2;
        const r = s.run;
        const kn = r?.tireLoadN != null ? r.tireLoadN / 1000 : null;
        const delay = reduced ? 0 : i * 0.12;
        return (
          <g key={s.n}>
            {/* x labels */}
            <text
              x={cx(i)}
              y={lowerBottom + 17}
              textAnchor="middle"
              className={r ? "fill-ink font-mono" : "fill-muted font-mono"}
              fontSize={fs}
              letterSpacing="0.03em"
            >
              {t.run(s.n)}
            </text>
            {!phone && s.change.map((line, k) => (
              <text
                key={k}
                x={cx(i)}
                y={lowerBottom + 32 + k * (fs + 2)}
                textAnchor="middle"
                className="fill-muted"
                fontSize={fs - 1}
              >
                {line}
              </text>
            ))}

            {/* not run yet: placeholder */}
            {!r && (
              <rect
                x={x}
                y={yL(8)}
                width={bw}
                height={yL(0) - yL(8)}
                rx={3}
                fill="none"
                stroke="var(--color-line-strong)"
                strokeDasharray="3 3"
              />
            )}

            {/* stalled: no landing */}
            {r && kn == null && (
              <motion.g
                initial={{ opacity: 0 }}
                animate={{ opacity: show ? 1 : 0 }}
                transition={{ duration: dur * 0.7, delay }}
              >
                <text x={cx(i)} y={m.t + uh * 0.35} textAnchor="middle" className="fill-muted font-mono" fontSize={fs - 1}>
                  {t.stalled[0]}
                </text>
                <text x={cx(i)} y={m.t + uh * 0.35 + fs + 3} textAnchor="middle" className="fill-muted font-mono" fontSize={fs - 1}>
                  {t.stalled[1](r.stallDeg ?? 0)}
                </text>
                <text x={cx(i)} y={m.t + uh * 0.35 + 2 * (fs + 3)} textAnchor="middle" className="fill-muted font-mono" fontSize={fs - 1}>
                  {t.stalled[2]}
                </text>
              </motion.g>
            )}

            {/* bar */}
            {kn != null && (
              <motion.g
                style={{ transformBox: "fill-box", originY: 1 }}
                initial={{ scaleY: 0 }}
                animate={{ scaleY: show ? 1 : 0 }}
                transition={{ duration: dur, delay, ease: EASE_OUT }}
              >
                {/* below the limit */}
                <rect x={x} y={yL(Math.min(kn, limitKN))} width={bw} height={yL(0) - yL(Math.min(kn, limitKN))} fill="var(--color-line-strong)" />
                {/* above the limit, lower segment */}
                {kn > limitKN && (
                  <rect x={x} y={yL(Math.min(kn, LOWER_MAX))} width={bw} height={yL(limitKN) - yL(Math.min(kn, LOWER_MAX))} fill="var(--color-fail)" />
                )}
                {/* upper segment */}
                {kn > LOWER_MAX && (
                  <>
                    <rect x={x} y={yU(kn)} width={bw} height={upperBottom - yU(kn)} fill="var(--color-fail)" />
                    {/* break marks on the bar */}
                    <path
                      d={`M${x - 3} ${upperBottom + gap * 0.42} l${bw + 6} -6 M${x - 3} ${upperBottom + gap * 0.78} l${bw + 6} -6`}
                      stroke="var(--color-muted)"
                      strokeWidth={1}
                    />
                  </>
                )}
              </motion.g>
            )}

            {/* value label */}
            {kn != null && (
              <motion.text
                x={cx(i)}
                y={(kn > LOWER_MAX ? yU(kn) : yL(kn)) - 7}
                textAnchor="middle"
                className="fill-ink font-mono"
                fontSize={fs}
                fontWeight={500}
                initial={{ opacity: 0 }}
                animate={{ opacity: show ? 1 : 0 }}
                transition={{ duration: dur * 0.5, delay: delay + dur * 0.7 }}
              >
                {fmt(kn, 1, lang)} kN
              </motion.text>
            )}
            {kn != null && baselineKN && s === last && kn < baselineKN && (
              <motion.text
                x={cx(i)}
                y={(kn > LOWER_MAX ? yU(kn) : yL(kn)) - 7 - fs - 4}
                textAnchor="middle"
                className="fill-accent-ink font-mono"
                fontSize={fs - 0.5}
                initial={{ opacity: 0 }}
                animate={{ opacity: show ? 1 : 0 }}
                transition={{ duration: dur * 0.5, delay: delay + dur }}
              >
                {MINUS}
                {t.drop(Math.round((1 - kn / baselineKN) * 100))}
              </motion.text>
            )}
          </g>
        );
      })}
    </svg>
    {phone && notes.length > 0 && (
      <ul className="mt-2 space-y-0.5 text-xs leading-snug text-muted">
        {notes.map((s) => (
          <li key={s.n}>
            <span className="font-mono text-ink">{t.run(s.n)}</span> · {s.change.join(" ")}
          </li>
        ))}
      </ul>
    )}
    </>
  );
}
