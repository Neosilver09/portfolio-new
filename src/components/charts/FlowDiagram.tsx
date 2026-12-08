"use client";

import { useEffect, useId, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import type { DiagramId, Locale } from "@/content/types";
import { DIAGRAMS, type Box, type DiagramSpec, type Layout, type NodeKind } from "./diagrams";
import { EASE_OUT, useReduced } from "./hooks";

const STEP = 0.16; // s between nodes lighting up

function center(b: Box): [number, number] {
  return [b.x + b.w / 2, b.y + b.h / 2];
}

/** Connector between two boxes: right->left if the target is to the right, else bottom->top. */
function edge(a: Box, b: Box): { d: string; start: [number, number]; end: [number, number] } {
  if (b.x >= a.x + a.w - 1) {
    const s: [number, number] = [a.x + a.w, a.y + a.h / 2];
    const e: [number, number] = [b.x, b.y + b.h / 2];
    const k = (e[0] - s[0]) * 0.5;
    return { d: `M${s[0]} ${s[1]} C${s[0] + k} ${s[1]} ${e[0] - k} ${e[1]} ${e[0]} ${e[1]}`, start: s, end: e };
  }
  const s: [number, number] = [a.x + a.w / 2, a.y + a.h];
  const e: [number, number] = [b.x + b.w / 2, b.y];
  const k = (e[1] - s[1]) * 0.5;
  return { d: `M${s[0]} ${s[1]} C${s[0]} ${s[1] + k} ${e[0]} ${e[1] - k} ${e[0]} ${e[1]}`, start: s, end: e };
}

function tokenPath(spec: DiagramSpec, lay: Layout): string {
  const parts: string[] = [];
  const r = spec.route;
  const c0 = center(lay.boxes[r[0]]);
  parts.push(`M${c0[0]} ${c0[1]}`);
  for (let i = 0; i < r.length - 1; i++) {
    const e = edge(lay.boxes[r[i]], lay.boxes[r[i + 1]]);
    const c = center(lay.boxes[r[i + 1]]);
    parts.push(`L${e.start[0]} ${e.start[1]}`, e.d.replace(/^M[^C]+/, ""), `L${c[0]} ${c[1]}`);
  }
  if (spec.loop && lay.loop) {
    const c = center(lay.boxes[spec.loop.to]);
    parts.push(`L${lay.loop.start[0]} ${lay.loop.start[1]}`, lay.loop.rest, `L${c[0]} ${c[1]}`);
  }
  return parts.join(" ");
}

const STYLE: Record<NodeKind, { fill: string; stroke: string; width: number; tag: string }> = {
  data: { fill: "var(--color-surface)", stroke: "var(--color-line-strong)", width: 1, tag: "var(--color-muted)" },
  ai: { fill: "var(--color-surface)", stroke: "AI", width: 1.5, tag: "var(--color-violet)" },
  human: { fill: "var(--color-surface)", stroke: "var(--color-ink)", width: 1.6, tag: "var(--color-ink)" },
  code: { fill: "var(--color-surface)", stroke: "var(--color-line-strong)", width: 1, tag: "var(--color-muted)" },
  pass: { fill: "var(--color-pass-soft)", stroke: "var(--color-pass)", width: 1.2, tag: "var(--color-pass-ink)" },
  fail: { fill: "var(--color-fail-soft)", stroke: "var(--color-fail)", width: 1.2, tag: "var(--color-fail-ink)" },
  focus: { fill: "var(--color-surface)", stroke: "var(--color-accent)", width: 1.5, tag: "var(--color-accent-ink)" },
};

function PersonIcon({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} aria-hidden="true">
      <circle cx={6} cy={4} r={3.2} fill="var(--color-ink)" />
      <path d="M0 14 C0 9.5 2.8 7.8 6 7.8 C9.2 7.8 12 9.5 12 14 Z" fill="var(--color-ink)" />
    </g>
  );
}

function DiagramSvg({
  spec,
  lay,
  lang,
  narrow,
}: {
  spec: DiagramSpec;
  lay: Layout;
  lang: Locale;
  narrow: boolean;
}) {
  const svgRef = useRef<SVGSVGElement>(null);
  const seen = useInView(svgRef, { once: true, amount: 0.3 });
  const visible = useInView(svgRef, { amount: 0.05 });
  const reduced = useReduced();
  const [ready, setReady] = useState(false);
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const gradId = `ai-${uid}`;
  const show = seen || reduced;
  const n = spec.nodes.length;
  const order = new Map(spec.nodes.map((nd, i) => [nd.id, i]));

  // The token starts after every node is lit, and pauses off-screen.
  useEffect(() => {
    if (!seen || reduced) return;
    const id = window.setTimeout(() => setReady(true), (n * STEP + 0.9) * 1000);
    return () => window.clearTimeout(id);
  }, [seen, reduced, n]);
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || !ready) return;
    if (visible) svg.unpauseAnimations();
    else svg.pauseAnimations();
  }, [visible, ready]);

  const fs = narrow ? 13.5 : 14.5;
  const tokenD = tokenPath(spec, lay);

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${lay.w} ${lay.h}`}
      width="100%"
      role="img"
      aria-label={spec.aria[lang]}
      className="block h-auto overflow-visible"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--color-accent)" />
          <stop offset="55%" stopColor="var(--color-violet)" />
          <stop offset="100%" stopColor="var(--color-teal)" />
        </linearGradient>
        <filter id={`glow-${uid}`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>

      {/* edges */}
      {spec.edges.map(([a, b]) => {
        const e = edge(lay.boxes[a], lay.boxes[b]);
        const i = Math.max(order.get(a) ?? 0, order.get(b) ?? 0);
        return (
          <g key={`${a}-${b}`}>
            <motion.path
              d={e.d}
              fill="none"
              stroke="var(--color-line-strong)"
              strokeWidth={1.2}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: show ? 1 : 0 }}
              transition={{ duration: reduced ? 0 : 0.45, delay: reduced ? 0 : i * STEP, ease: EASE_OUT }}
            />
            <motion.circle
              cx={e.end[0]}
              cy={e.end[1]}
              r={2.6}
              fill="var(--color-line-strong)"
              initial={{ opacity: 0 }}
              animate={{ opacity: show ? 1 : 0 }}
              transition={{ duration: reduced ? 0 : 0.2, delay: reduced ? 0 : i * STEP + 0.35 }}
            />
          </g>
        );
      })}
      {spec.loop && lay.loop && (
        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: show ? 1 : 0 }}
          transition={{ duration: reduced ? 0 : 0.6, delay: reduced ? 0 : n * STEP }}
        >
          <path
            d={`M${lay.loop.start[0]} ${lay.loop.start[1]} ${lay.loop.rest}`}
            fill="none"
            stroke="var(--color-line-strong)"
            strokeWidth={1.2}
            strokeDasharray="4 4"
          />
          {lay.loop.label && (
            <g transform={`translate(${lay.loop.label.x} ${lay.loop.label.y}) rotate(${lay.loop.label.rotate ?? 0})`}>
              <rect x={-58} y={-9} width={116} height={18} rx={9} fill="var(--color-paper)" />
              <text textAnchor="middle" dy="0.34em" className="fill-muted font-mono" fontSize={10.5} letterSpacing="0.06em">
                {spec.loop.label[lang]}
              </text>
            </g>
          )}
        </motion.g>
      )}

      {/* token, under the nodes so it "enters" them */}
      {ready && !reduced && (
        <g>
          <circle r={9} fill="var(--color-accent)" opacity={0.16}>
            <animateMotion dur={`${spec.route.length * 1.5}s`} repeatCount="indefinite" path={tokenD} />
          </circle>
          <circle r={4} fill="var(--color-accent)">
            <animateMotion dur={`${spec.route.length * 1.5}s`} repeatCount="indefinite" path={tokenD} />
          </circle>
        </g>
      )}

      {/* nodes */}
      {spec.nodes.map((nd, i) => {
        const b = lay.boxes[nd.id];
        const st = STYLE[nd.kind];
        const stroke = st.stroke === "AI" ? `url(#${gradId})` : st.stroke;
        const lines = nd.label[lang];
        const hasTag = !!nd.tag;
        const tagH = hasTag ? 16 : 0;
        const chipsH = nd.chips ? 20 : 0;
        const lh = fs * 1.22;
        const blockH = tagH + lines.length * lh + chipsH;
        const top = b.y + (b.h - blockH) / 2;
        const isMono = nd.kind === "code";
        return (
          <motion.g
            key={nd.id}
            initial={{ opacity: 0.18 }}
            animate={{ opacity: show ? 1 : 0.18 }}
            transition={{ duration: reduced ? 0 : 0.5, delay: reduced ? 0 : i * STEP, ease: EASE_OUT }}
          >
            {nd.kind === "ai" && (
              <rect
                x={b.x + 6}
                y={b.y + 8}
                width={b.w - 12}
                height={b.h - 8}
                rx={16}
                fill={`url(#${gradId})`}
                opacity={0.22}
                filter={`url(#glow-${uid})`}
              />
            )}
            <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={14} fill={st.fill} stroke={stroke} strokeWidth={st.width} />
            {nd.kind === "human" && <PersonIcon x={b.x + 10} y={b.y + 9} />}
            {hasTag && (
              <text
                x={b.x + b.w / 2}
                y={top + 10}
                textAnchor="middle"
                className="font-mono"
                fontSize={9.5}
                letterSpacing="0.12em"
                fill={nd.kind === "ai" ? `url(#${gradId})` : st.tag}
                fontWeight={nd.kind === "ai" || nd.kind === "focus" ? 600 : 500}
              >
                {nd.tag![lang].toUpperCase()}
              </text>
            )}
            {lines.map((ln, k) => (
              <text
                key={k}
                x={b.x + b.w / 2}
                y={top + tagH + lh * (k + 0.78)}
                textAnchor="middle"
                className={isMono ? "font-mono" : "font-sans"}
                fontSize={isMono ? fs - 1 : fs}
                fontWeight={nd.kind === "human" ? 600 : 500}
                fill={nd.kind === "pass" ? "var(--color-pass-ink)" : nd.kind === "fail" ? "var(--color-fail-ink)" : "var(--color-ink)"}
              >
                {ln}
              </text>
            ))}
            {nd.chips && (
              <g transform={`translate(${b.x + b.w / 2} ${top + tagH + lines.length * lh + 6})`}>
                <rect x={-47} y={0} width={44} height={15} rx={7.5} fill="var(--color-pass-soft)" />
                <text x={-25} y={11} textAnchor="middle" className="font-mono" fontSize={9} fill="var(--color-pass-ink)" letterSpacing="0.08em">
                  PASS
                </text>
                <rect x={3} y={0} width={44} height={15} rx={7.5} fill="var(--color-fail-soft)" />
                <text x={25} y={11} textAnchor="middle" className="font-mono" fontSize={9} fill="var(--color-fail-ink)" letterSpacing="0.08em">
                  FAIL
                </text>
              </g>
            )}
          </motion.g>
        );
      })}
    </svg>
  );
}

export function FlowDiagram({ id, lang }: { id: DiagramId; lang: Locale }) {
  const spec = DIAGRAMS[id];
  return (
    <div className="w-full">
      <div className="hidden md:block">
        <DiagramSvg spec={spec} lay={spec.wide} lang={lang} narrow={false} />
      </div>
      <div className="mx-auto max-w-[420px] md:hidden">
        <DiagramSvg spec={spec} lay={spec.narrow} lang={lang} narrow />
      </div>
    </div>
  );
}
