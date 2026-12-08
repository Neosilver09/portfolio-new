"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Locale } from "@/content/types";
import { exact, fmt, mulberry32 } from "@/components/charts/lib";
import { EASE_OUT, useReduced } from "@/components/charts/hooks";
import {
  CASES,
  DAIDALUS_WITNESS,
  TCOA,
  runTests,
  type CaseId,
  type Input,
  type Mode,
  type RunResult,
} from "./cases";
import { AiOrb } from "@/components/motion/AiOrb";
import { ShimmerText } from "@/components/motion/ShimmerText";
import { DEMO_STRINGS } from "./strings";

const CASE_IDS: CaseId[] = ["shift", "drop", "daidalus"];
const COUNTS = [10, 100, 1000] as const;
type Count = (typeof COUNTS)[number];
const COLS: Record<Count, number> = { 10: 10, 100: 20, 1000: 40 };
const FILL_S: Record<Count, number> = { 10: 0.8, 100: 1.3, 1000: 2.0 };

function Segmented<T extends string | number>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="font-mono text-xs uppercase tracking-[0.12em] text-muted">{label}</span>
      <div role="group" aria-label={label} className="inline-flex w-fit rounded-full bg-paper p-0.5 ring-1 ring-line">
        {options.map((o) => (
          <button
            key={String(o.value)}
            type="button"
            aria-pressed={o.value === value}
            onClick={() => onChange(o.value)}
            className={`min-h-10 rounded-full px-3.5 py-1 text-[13px] transition-colors md:min-h-8 ${
              o.value === value ? "bg-surface text-ink shadow-sm ring-1 ring-line-strong" : "text-muted hover:text-ink"
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function decisionWord(alert: boolean, lang: Locale) {
  const t = DEMO_STRINGS[lang].rule;
  return alert ? t.alert : t.noAlert;
}

function formatInput(id: CaseId, i: Input, lang: Locale) {
  const t = DEMO_STRINGS[lang].rule;
  if (id === "daidalus") return t.fmtDaa(exact(i.sz!), exact(i.vz!));
  const d = fmt(i.d!, 0, lang);
  const v = fmt(i.v10! / 10, 1, lang);
  return id === "drop" ? t.fmtDrop(d, v, !!i.landing) : t.fmtShift(d, v);
}

/** The IEEE arithmetic of the DAIDALUS case, as both sides compute it. */
function DaaArithmetic({ sz, vz, lang }: { sz: number; vz: number; lang: Locale }) {
  const t = DEMO_STRINGS[lang].rule;
  const q = -sz / vz;
  const l = -sz * vz;
  const r = TCOA * vz * vz;
  return (
    <div className="mt-2 space-y-1 font-mono text-xs leading-relaxed">
      <div className="text-ink">
        <span className="text-muted">{t.origSays}{t.colon}</span>−sz ÷ vz = <span className="text-fail-ink">{exact(q)}</span>{" "}
        {q <= TCOA ? "≤" : ">"} {TCOA} → {decisionWord(CASES.daidalus.original({ sz, vz }), lang)}
      </div>
      <div className="text-ink">
        <span className="text-muted">{t.cardSays}{t.colon}</span>−sz·vz = {exact(l)} {l <= r ? "≤" : ">"} {TCOA}·vz² = {exact(r)} →{" "}
        {decisionWord(CASES.daidalus.card({ sz, vz }), lang)}
      </div>
    </div>
  );
}

export function CatchWrongRule({ lang }: { lang: Locale }) {
  const t = DEMO_STRINGS[lang].rule;
  const reduced = useReduced();
  const uid = useId();
  const [caseId, setCaseId] = useState<CaseId>("shift");
  const [count, setCount] = useState<Count>(100);
  const [mode, setMode] = useState<Mode>("random");
  const [result, setResult] = useState<RunResult | null>(null);
  const [shown, setShown] = useState(0);
  const [runId, setRunId] = useState(0);
  const raf = useRef<number | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(
    () => () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    },
    [],
  );

  const reset = () => {
    if (raf.current) cancelAnimationFrame(raf.current);
    setResult(null);
    setShown(0);
  };

  const run = () => {
    if (raf.current) cancelAnimationFrame(raf.current);
    const next = runId + 1;
    setRunId(next);
    const seed = (CASE_IDS.indexOf(caseId) + 1) * 1_000_003 + (mode === "boundary" ? 7919 : 0) + count * 31 + next * 97;
    const r = runTests(caseId, mode, count, mulberry32(seed));
    setResult(r);
    if (reduced) {
      setShown(count);
      return;
    }
    setShown(0);
    const total = FILL_S[count] * 1000;
    const t0 = performance.now();
    const tick = (now: number) => {
      const k = Math.min(count, Math.ceil(((now - t0) / total) * count));
      setShown(k);
      if (k < count) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  };

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    let j = -1;
    if (e.key === "ArrowRight") j = (i + 1) % CASE_IDS.length;
    if (e.key === "ArrowLeft") j = (i - 1 + CASE_IDS.length) % CASE_IDS.length;
    if (e.key === "Home") j = 0;
    if (e.key === "End") j = CASE_IDS.length - 1;
    if (j >= 0) {
      e.preventDefault();
      setCaseId(CASE_IDS[j]);
      reset();
      tabRefs.current[j]?.focus();
    }
  };

  const c = t.cases[caseId];
  const cols = COLS[count];
  const rows = Math.ceil(count / cols);
  const cell = 400 / cols;
  const rad = Math.min(7, cell * 0.33);
  const done = result != null && shown >= count;
  const sameN = result ? result.same.slice(0, shown).filter(Boolean).length : 0;
  const diffN = result ? shown - sameN : 0;
  const found = result != null && result.first >= 0 && shown > result.first;
  const cex = found ? result!.inputs[result!.first] : null;
  const w = DAIDALUS_WITNESS;

  return (
    <div className="w-full font-sans">
      {/* tabs */}
      <div role="tablist" aria-label={t.tabsLabel} className="mb-4 flex flex-wrap gap-1.5">
        {CASE_IDS.map((id, i) => (
          <button
            key={id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            role="tab"
            type="button"
            id={`${uid}-tab-${id}`}
            aria-selected={id === caseId}
            aria-controls={`${uid}-panel`}
            tabIndex={id === caseId ? 0 : -1}
            onKeyDown={(e) => onTabKey(e, i)}
            onClick={() => {
              setCaseId(id);
              reset();
            }}
            className={`min-h-11 md:min-h-9 rounded-full px-3.5 py-1.5 text-[13px] transition-colors ${
              id === caseId ? "bg-ink text-white" : "bg-surface text-muted ring-1 ring-line hover:text-ink"
            }`}
          >
            {t.tabs[id]}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`${uid}-panel`} aria-labelledby={`${uid}-tab-${caseId}`}>
        {/* code vs card */}
        <div className="grid gap-3 md:grid-cols-2">
          <div className="min-w-0 rounded-2xl border border-line bg-surface p-4">
            <div className="mb-2 font-mono text-xs uppercase tracking-[0.12em] text-muted">{t.original}</div>
            <pre className="overflow-x-auto font-mono text-xs leading-[1.7] text-ink">
              {c.code.map((ln, k) => (
                <div key={k} className={k === c.hl ? "-mx-1.5 rounded bg-ink/[0.06] px-1.5" : ""}>
                  {ln || " "}
                </div>
              ))}
            </pre>
          </div>
          <div className="min-w-0 rounded-2xl border border-line bg-surface p-4">
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-muted">{t.card}</span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
                <AiOrb calm size={12} />
                {t.cardChip}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-ink">{c.statement}</p>
            <div className="mt-3 font-mono text-xs uppercase tracking-[0.1em] text-muted">{t.condition}</div>
            <code className="mt-1 block overflow-x-auto rounded-lg bg-surface/80 px-2.5 py-1.5 font-mono text-xs text-ink ring-1 ring-line">
              {c.cond}
            </code>
            {caseId === "daidalus" && (
              <div className="mt-3 border-t border-line pt-2.5">
                <p className="text-[12px] leading-snug text-muted">{t.witness}</p>
                <div className="mt-1 font-mono text-xs text-ink">{t.fmtDaa(exact(w.sz), exact(w.vz))}</div>
                <DaaArithmetic sz={w.sz} vz={w.vz} lang={lang} />
              </div>
            )}
          </div>
        </div>

        {/* controls */}
        <div className="mt-4 flex flex-wrap items-end gap-x-6 gap-y-3">
          <Segmented<Count>
            label={t.states}
            value={count}
            options={COUNTS.map((n) => ({ value: n, label: fmt(n, 0, lang) }))}
            onChange={(v) => {
              setCount(v);
              reset();
            }}
          />
          <Segmented<Mode>
            label={t.sampling}
            value={mode}
            options={[
              { value: "random", label: t.random },
              { value: "boundary", label: t.boundary },
            ]}
            onChange={(v) => {
              setMode(v);
              reset();
            }}
          />
          <button
            type="button"
            onClick={run}
            className="min-h-11 md:min-h-9 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-accent-ink"
          >
            <svg viewBox="0 0 10 10" className="h-2.5 w-2.5" aria-hidden="true">
              <path d="M2 1.2v7.6L8.6 5Z" fill="currentColor" />
            </svg>
            {result ? t.runAgain : t.run}
          </button>
        </div>

        {/* results */}
        <div className="mt-4 grid gap-3 md:grid-cols-[3fr_2fr]">
          <div className="rounded-2xl border border-line bg-surface p-3">
            <svg
              viewBox={`0 0 400 ${rows * cell}`}
              width="100%"
              className="block h-auto"
              role="img"
              aria-label={result && done ? t.gridLabel(count, sameN, diffN) : t.idle}
            >
              {Array.from({ length: count }, (_, k) => {
                const filled = result != null && k < shown;
                const fill = !filled
                  ? "var(--color-line)"
                  : result!.same[k]
                    ? "var(--color-pass)"
                    : "var(--color-fail)";
                return (
                  <circle
                    key={k}
                    cx={(k % cols) * cell + cell / 2}
                    cy={Math.floor(k / cols) * cell + cell / 2}
                    r={filled && !result!.same[k] ? rad * 1.25 : rad}
                    fill={fill}
                    opacity={filled && result!.same[k] ? 0.75 : 1}
                  />
                );
              })}
            </svg>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs">
              {result ? (
                <>
                  <span className="inline-flex items-center gap-1.5">
                    <AiOrb calm size={12} state={done ? "idle" : "thinking"} />
                    <ShimmerText active={!done} restClassName="text-ink">
                      {fmt(shown, 0, lang)} {t.tested}
                    </ShimmerText>
                  </span>
                  <span className="text-pass-ink">
                    ● {fmt(sameN, 0, lang)} {t.same}
                  </span>
                  <span className="text-fail-ink">
                    ● {fmt(diffN, 0, lang)} {t.different}
                  </span>
                </>
              ) : (
                <span className="text-muted">{t.idle}</span>
              )}
            </div>
          </div>

          <div className="min-h-[7rem]" aria-live="polite">
            <AnimatePresence mode="wait">
              {cex && result && (
                <motion.div
                  key={`cex-${runId}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduced ? 0 : 0.3, ease: EASE_OUT }}
                  className="rounded-2xl border border-fail/40 bg-fail-soft/60 p-4"
                >
                  <div className="font-mono text-xs uppercase tracking-[0.12em] text-fail-ink">{t.first(result.first + 1)}</div>
                  <p className="mt-1.5 break-words font-mono text-[12px] leading-relaxed text-ink">{formatInput(caseId, cex, lang)}</p>
                  <p className="mt-1.5 text-sm text-ink">
                    → {t.origSays}{t.colon}<strong className="font-medium">{decisionWord(CASES[caseId].original(cex), lang)}</strong> · {t.cardSays}{t.colon}
                    <strong className="font-medium">{decisionWord(CASES[caseId].card(cex), lang)}</strong>
                  </p>
                  {caseId === "daidalus" && <DaaArithmetic sz={cex.sz!} vz={cex.vz!} lang={lang} />}
                </motion.div>
              )}
              {done && result && result.first < 0 && (
                <motion.div
                  key={`none-${runId}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduced ? 0 : 0.3, ease: EASE_OUT }}
                  className="rounded-2xl border border-line bg-surface p-4"
                >
                  <p className="text-sm text-ink">{t.none(count)}</p>
                  <p className="mt-1 text-[13px] text-muted">{t.noneHint}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          {result && done ? t.gridLabel(count, sameN, diffN) : ""}
        </p>

        <p className="mt-4 text-[12px] leading-snug text-muted">{t.footnote}</p>
      </div>
    </div>
  );
}
