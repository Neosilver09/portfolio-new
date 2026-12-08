"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import type { Locale } from "@/content/types";
import { DETECTION_CURVES, type Strategy } from "./data";
import { fmt } from "./lib";
import { EASE_OUT, useReduced } from "./hooks";
import { CHART_STRINGS } from "./strings";

const X0 = Math.log10(8);
const X1 = Math.log10(12500);
type Fx = (v: number) => number;

const STYLE: Record<Strategy, { stroke: string; band: string; bandOpacity: number; width: number }> = {
  BOUNDARY: { stroke: "var(--color-accent)", band: "var(--color-accent)", bandOpacity: 0.13, width: 2.2 },
  SYSTEMATIC: { stroke: "var(--color-ink)", band: "var(--color-ink)", bandOpacity: 0.03, width: 1.6 },
  RANDOM: { stroke: "var(--color-muted)", band: "var(--color-muted)", bandOpacity: 0.11, width: 1.6 },
};
const ORDER: Strategy[] = ["RANDOM", "SYSTEMATIC", "BOUNDARY"];
const TICKS = [10, 30, 100, 300, 1000, 3000, 10000];
const TICK_LABEL: Record<number, string> = { 10: "10", 30: "30", 100: "100", 300: "300", 1000: "1k", 3000: "3k", 10000: "10k" };

function linePath(s: Strategy, x: Fx, y: Fx) {
  return DETECTION_CURVES[s].map((p, i) => `${i ? "L" : "M"}${x(p.n).toFixed(1)} ${y(p.mean).toFixed(1)}`).join(" ");
}
function bandPath(s: Strategy, x: Fx, y: Fx) {
  const pts = DETECTION_CURVES[s];
  const top = pts.map((p, i) => `${i ? "L" : "M"}${x(p.n).toFixed(1)} ${y(p.hi).toFixed(1)}`).join(" ");
  const bot = [...pts].reverse().map((p) => `L${x(p.n).toFixed(1)} ${y(p.lo).toFixed(1)}`).join(" ");
  return `${top} ${bot} Z`;
}

export function DetectionCurveChart({ lang }: { lang: Locale }) {
  const t = CHART_STRINGS[lang].curve;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reduced = useReduced();
  const show = inView || reduced;
  const d = reduced ? 0 : 1.1;
  const pct = (p: number) => fmt(p * 100, 0, lang) + t.pct;

  const aria = t.aria(
    ORDER.slice()
      .reverse()
      .map((s) => {
        const pts = DETECTION_CURVES[s];
        return t.ariaSeries(t.names[s], pct(pts[0].mean), pct(pts[pts.length - 1].mean));
      })
      .join(" "),
  );

  return (
    <div ref={ref} className="mx-auto w-full max-w-[760px]">
      <div className="sm:hidden">
        <CurveSvg W={400} H={330} fs={12} show={show} d={d} lang={lang} aria={aria} />
      </div>
      <div className="hidden sm:block">
        <CurveSvg W={640} H={350} fs={11} show={show} d={d} lang={lang} aria={aria} />
      </div>
    </div>
  );
}

function CurveSvg({ W, H, fs, show, d, lang, aria }: { W: number; H: number; fs: number; show: boolean; d: number; lang: Locale; aria: string }) {
  const t = CHART_STRINGS[lang].curve;
  const pct = (p: number) => fmt(p * 100, 0, lang) + t.pct;
  const narrow = W < 500;
  const M = { l: 40, r: narrow ? 104 : 122, t: 34, b: 50 };
  const PW = W - M.l - M.r;
  const PH = H - M.t - M.b;
  const x = (n: number) => M.l + ((Math.log10(n) - X0) / (X1 - X0)) * PW;
  const y = (p: number) => M.t + (1 - p) * PH;
  return (
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={aria} className="block h-auto">
        <text x={0} y={14} className="fill-muted font-mono" fontSize={fs} letterSpacing="0.04em">
          {t.yAxis}
        </text>
        {[0, 0.25, 0.5, 0.75, 1].map((p) => (
          <g key={p}>
            <line
              x1={M.l}
              x2={M.l + PW}
              y1={y(p)}
              y2={y(p)}
              stroke={p === 0 ? "var(--color-line-strong)" : "var(--color-line)"}
              strokeWidth={1}
            />
            <text x={M.l - 8} y={y(p)} dy="0.32em" textAnchor="end" className="fill-muted font-mono" fontSize={fs}>
              {pct(p)}
            </text>
          </g>
        ))}
        {TICKS.map((n) => (
          <g key={n}>
            <line x1={x(n)} x2={x(n)} y1={M.t + PH} y2={M.t + PH + 4} stroke="var(--color-line-strong)" />
            <text x={x(n)} y={M.t + PH + 18} textAnchor="middle" className="fill-muted font-mono" fontSize={fs}>
              {TICK_LABEL[n]}
            </text>
          </g>
        ))}
        <text x={M.l + PW / 2} y={H - 6} textAnchor="middle" className="fill-muted" fontSize={fs + 1}>
          {t.xAxis}
        </text>

        {/* bands */}
        {ORDER.map((s) => (
          <motion.path
            key={`b${s}`}
            d={bandPath(s, x, y)}
            fill={STYLE[s].band}
            initial={{ opacity: 0 }}
            animate={{ opacity: show ? STYLE[s].bandOpacity : 0 }}
            transition={{ duration: d * 0.6, delay: d * 0.8 }}
          />
        ))}
        {/* lines */}
        {ORDER.map((s, i) => (
          <motion.path
            key={`l${s}`}
            d={linePath(s, x, y)}
            fill="none"
            stroke={STYLE[s].stroke}
            strokeWidth={STYLE[s].width}
            strokeLinejoin="round"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: show ? 1 : 0 }}
            transition={{ duration: d, delay: d * 0.12 * i, ease: EASE_OUT }}
          />
        ))}
        {/* points */}
        {ORDER.map((s, i) =>
          DETECTION_CURVES[s].map((p, k) => (
            <motion.circle
              key={`p${s}${p.n}`}
              cx={x(p.n)}
              cy={y(p.mean)}
              r={s === "BOUNDARY" ? 3.4 : 2.8}
              fill="var(--color-surface)"
              stroke={STYLE[s].stroke}
              strokeWidth={1.5}
              initial={{ opacity: 0 }}
              animate={{ opacity: show ? 1 : 0 }}
              transition={{ duration: d * 0.3, delay: d * (0.12 * i + (k / 6) * 0.85) }}
            />
          )),
        )}
        {/* direct labels */}
        {ORDER.map((s) => {
          const last = DETECTION_CURVES[s][DETECTION_CURVES[s].length - 1];
          return (
            <motion.text
              key={`t${s}`}
              x={x(last.n) + 10}
              y={y(last.mean)}
              dy="0.32em"
              fontSize={fs + 1.5}
              initial={{ opacity: 0 }}
              animate={{ opacity: show ? 1 : 0 }}
              transition={{ duration: d * 0.4, delay: d }}
            >
              <tspan fill={STYLE[s].stroke} fontWeight={s === "BOUNDARY" ? 600 : 500}>
                {t.names[s]}
              </tspan>
              <tspan className="fill-muted font-mono" fontSize={fs + 0.5} dx={narrow ? 4 : 6}>
                {pct(last.mean)}
              </tspan>
            </motion.text>
          );
        })}
        {/* band key */}
        <g transform={`translate(${M.l + PW - (narrow ? 132 : 150)}, ${M.t + PH - 18})`}>
          <rect width={14} height={9} y={-7} rx={2} fill="var(--color-muted)" opacity={0.22} />
          <text x={20} y={0} className="fill-muted" fontSize={fs}>
            {t.band}
          </text>
        </g>
      </svg>
  );
}
