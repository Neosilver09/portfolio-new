"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Locale } from "@/content/types";
import {
  AIRTIME_LIMIT_S,
  GAS_IN_TANK_KG,
  GAS_NEEDED_30S_KG,
  REQUIREMENTS_TOTAL,
  ROADSTER_RUNS,
  TIRE_LIMIT_N,
  type RoadsterRun,
  type RoadsterRunId,
} from "@/components/charts/data";
import { fmt } from "@/components/charts/lib";
import { EASE_OUT, useReduced } from "@/components/charts/hooks";
import { CHART_STRINGS } from "@/components/charts/strings";
import { TireLoadPlot, type TireSlot } from "@/components/charts/TireLoadPlot";
import { AiOrb } from "@/components/motion/AiOrb";
import { StatusPill } from "@/components/motion/StatusPill";
import { StreamText } from "@/components/motion/StreamText";
import { DEMO_STRINGS } from "./strings";

type ProposalId = "p1" | "p2" | "p3";
const PROPOSALS: ProposalId[] = ["p1", "p2", "p3"];
/** Real sequence of the recorded session (story.md section 0). */
const RESULT_OF: Record<ProposalId, { approve: RoadsterRunId; edit?: RoadsterRunId }> = {
  p1: { approve: "RUN-0002" },
  p2: { approve: "RUN-0003" },
  p3: { approve: "REF-R100", edit: "RUN-0004" },
};
const RUN_MS = 1200;

type Phase = "proposal" | "rejected" | "running";

interface State {
  step: number; // index in PROPOSALS; 3 = finished
  phase: Phase;
  runs: RoadsterRunId[]; // completed runs after the baseline
  edited: boolean[]; // per completed run: engineer edited the value
}

const INITIAL: State = { step: 0, phase: "proposal", runs: [], edited: [] };

function Badge({ kind, label, title }: { kind: "pass" | "fail" | "nm"; label: string; title?: string }) {
  const cls =
    kind === "pass"
      ? "bg-pass-soft text-pass-ink"
      : kind === "fail"
        ? "bg-fail-soft text-fail-ink"
        : "bg-paper text-muted ring-1 ring-line";
  return (
    <span title={title} className={`inline-flex min-w-[3.25rem] justify-center rounded-full px-2 py-0.5 font-mono text-xs font-medium tracking-[0.08em] ${cls}`}>
      {label}
    </span>
  );
}

function Verification({ run, lang }: { run: RoadsterRun; lang: Locale }) {
  const t = DEMO_STRINGS[lang].loop;
  const kn = run.tireLoadN != null ? run.tireLoadN / 1000 : null;
  const limitKN = TIRE_LIMIT_N / 1000;
  const rows = [
    {
      name: t.reqTire,
      measured: kn != null ? `${fmt(kn, 1, lang)} kN` : t.notMeasured,
      limit: `≤ ${fmt(limitKN, 1, lang)} kN`,
      margin: kn != null ? `${fmt(limitKN - kn, 1, lang, { sign: true })} kN` : "—",
      verdict: kn == null ? ("nm" as const) : kn <= limitKN ? ("pass" as const) : ("fail" as const),
      main: true,
    },
    {
      name: t.reqAir,
      measured: `${fmt(run.airtimeS, 2, lang)} s`,
      limit: `≥ ${AIRTIME_LIMIT_S} s`,
      margin: `${fmt(run.airtimeS - AIRTIME_LIMIT_S, 2, lang, { sign: true })} s`,
      verdict: run.airtimeS >= AIRTIME_LIMIT_S ? ("pass" as const) : ("fail" as const),
      main: false,
    },
  ];
  return (
    <div className="mt-3 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="hidden grid-cols-[1.6fr_1fr_0.9fr_1fr_auto] gap-2 border-b border-line px-3 py-1.5 font-mono text-xs uppercase tracking-[0.1em] text-muted sm:grid">
        <span>{t.cols.req}</span>
        <span>{t.cols.measured}</span>
        <span>{t.cols.limit}</span>
        <span>{t.cols.margin}</span>
        <span className="w-[3.25rem]" />
      </div>
      {rows.map((r) => (
        <div
          key={r.name}
          className={`grid grid-cols-[1fr_auto] gap-x-2 gap-y-1 px-3 py-2 text-sm sm:grid-cols-[1.6fr_1fr_0.9fr_1fr_auto] sm:items-center ${r.main ? "" : "border-t border-line"}`}
        >
          <span className={`text-[13px] ${r.main ? "font-medium text-ink" : "text-muted"}`}>{r.name}</span>
          <span className="justify-self-end sm:hidden">
            <Badge kind={r.verdict} label={r.verdict === "pass" ? t.pass : r.verdict === "fail" ? t.fail : t.nm} title={r.verdict === "nm" ? t.nmLong : undefined} />
          </span>
          <span className="col-span-2 flex flex-wrap gap-x-3 font-mono text-[12px] text-ink sm:col-span-1 sm:block">
            <span className="text-muted sm:hidden">{t.cols.measured}</span> {r.measured}
          </span>
          <span className="hidden font-mono text-[12px] text-muted sm:block">{r.limit}</span>
          <span className={`hidden font-mono text-[12px] sm:block ${r.verdict === "fail" ? "text-fail-ink" : "text-muted"}`}>{r.margin}</span>
          <span className="col-span-2 flex gap-3 font-mono text-xs text-muted sm:hidden">
            <span>
              {t.cols.limit} {r.limit}
            </span>
            <span className={r.verdict === "fail" ? "text-fail-ink" : ""}>
              {t.cols.margin} {r.margin}
            </span>
          </span>
          <span className="hidden sm:block">
            <Badge kind={r.verdict} label={r.verdict === "pass" ? t.pass : r.verdict === "fail" ? t.fail : t.nm} title={r.verdict === "nm" ? t.nmLong : undefined} />
          </span>
        </div>
      ))}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-paper/60 px-3 py-1.5">
        <span className="font-mono text-xs text-ink">{t.met(run.met, REQUIREMENTS_TOTAL)}</span>
        <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.08em] text-muted">
          <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden="true">
            <path d="M2 6.5 4.8 9 10 3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {t.checkedBy}
        </span>
      </div>
    </div>
  );
}

function ResultCard({ run, lang, title, sub }: { run: RoadsterRun; lang: Locale; title: string; sub?: string }) {
  const t = DEMO_STRINGS[lang].loop;
  return (
    <div className="rounded-2xl border border-line bg-surface/80 p-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink">{title}</h3>
        {sub && <span className="font-mono text-xs text-muted">{sub}</span>}
      </div>
      <p className="mt-1.5 text-sm leading-relaxed text-muted">{t.events[run.id]}</p>
      <Verification run={run} lang={lang} />
    </div>
  );
}

/** While a run replays: "Approved by the engineer" morphs into the working step. */
function RunningPill({ first, working }: { first: string; working: string }) {
  const reduced = useReduced();
  const [step, setStep] = useState(0);
  useEffect(() => {
    const t = window.setTimeout(() => setStep(1), reduced ? 0 : 320);
    return () => window.clearTimeout(t);
  }, [reduced]);
  return <StatusPill labels={[first, working]} step={step} working={step === 1} result={false} />;
}

/** The proposal's orb turns while its text streams in, then settles. */
function ProposalOrb() {
  const reduced = useReduced();
  const [busy, setBusy] = useState(true);
  useEffect(() => {
    const t = window.setTimeout(() => setBusy(false), 1100);
    return () => window.clearTimeout(t);
  }, []);
  return <AiOrb calm size={12} state={busy && !reduced ? "thinking" : "idle"} />;
}

export function DesignLoop({ lang }: { lang: Locale }) {
  const t = DEMO_STRINGS[lang].loop;
  const ct = CHART_STRINGS[lang].tire;
  const reduced = useReduced();
  const [s, setS] = useState<State>(INITIAL);
  const [live, setLive] = useState("");
  // Display only: whether the run now replaying was edited by the engineer.
  const [runEdited, setRunEdited] = useState(false);
  const timer = useRef<number | null>(null);
  const focusNext = useRef(false);
  const actionRef = useRef<HTMLButtonElement>(null);

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
    },
    [],
  );

  // After a run or a restart, move keyboard focus to the next action.
  useEffect(() => {
    if (focusNext.current && s.phase === "proposal") {
      focusNext.current = false;
      actionRef.current?.focus({ preventScroll: false });
    }
  }, [s.step, s.phase]);

  const approve = (edit: boolean) => {
    if (s.phase === "running" || s.step >= PROPOSALS.length) return;
    const pid = PROPOSALS[s.step];
    const runId = edit && RESULT_OF[pid].edit ? RESULT_OF[pid].edit! : RESULT_OF[pid].approve;
    setRunEdited(edit);
    setS((p) => ({ ...p, phase: "running" }));
    setLive(t.live.running);
    timer.current = window.setTimeout(() => {
      const run = ROADSTER_RUNS[runId];
      focusNext.current = true;
      setS((p) => ({ step: p.step + 1, phase: "proposal", runs: [...p.runs, runId], edited: [...p.edited, edit] }));
      setLive(t.live.run(run.n, run.tireLoadN != null ? fmt(run.tireLoadN / 1000, 1, lang) : null, run.met));
    }, RUN_MS);
  };
  const reject = () => {
    setS((p) => ({ ...p, phase: "rejected" }));
    setLive(t.live.rejected);
  };
  const restart = () => {
    if (timer.current) window.clearTimeout(timer.current);
    focusNext.current = true;
    setS(INITIAL);
    setLive("");
  };

  const baseline = ROADSTER_RUNS["RUN-0001"];
  const allRuns: RoadsterRun[] = [baseline, ...s.runs.map((id) => ROADSTER_RUNS[id])];
  const latest = allRuns[allRuns.length - 1];
  const earlier = allRuns.slice(0, -1);
  const finished = s.step >= PROPOSALS.length;
  const pid = finished ? null : PROPOSALS[s.step];
  const p = pid ? t.proposals[pid] : null;

  // chart slots: 4 runs, filled as they complete
  const slots: TireSlot[] = [1, 2, 3, 4].map((n) => {
    const run = allRuns.find((r) => r.n === n) ?? null;
    const key: RoadsterRunId = run ? run.id : (["RUN-0001", "RUN-0002", "RUN-0003", "RUN-0004"] as const)[n - 1];
    return { n, run, change: n === 4 && !run ? [] : ct.changes[key] };
  });
  const last = allRuns[allRuns.length - 1];
  const dur = reduced ? 0 : 0.35;

  const headerFor = (r: RoadsterRun, i: number) =>
    i === 0 ? t.baselineTitle : `${t.runTitle(r.n)} · ${s.edited[i - 1] ? t.editedBy : t.approvedBy}`;

  return (
    <div className="w-full overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface font-sans">
      {/* window bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line/70 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <AiOrb calm size={12} state={s.phase === "running" ? "thinking" : "idle"} />
          <span className="font-mono text-xs uppercase tracking-[0.12em] text-ink">{t.app}</span>
          <span className="hidden font-mono text-xs text-muted sm:inline">· {t.project}</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-paper px-2.5 py-0.5 font-mono text-xs text-ink ring-1 ring-line">
            <svg viewBox="0 0 10 10" className="h-2 w-2" aria-hidden="true">
              <circle cx="5" cy="5" r="4" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="5" cy="5" r="1.8" fill="currentColor" />
            </svg>
            {t.recorded}
          </span>
          <span className="rounded-full bg-paper px-2.5 py-0.5 font-mono text-xs text-muted ring-1 ring-line">{t.req}</span>
        </div>
      </div>

      <div className="grid gap-4 p-3 sm:p-4 lg:grid-cols-[1.2fr_1fr]">
        {/* chart */}
        <div className="order-1 rounded-2xl border border-line bg-surface/70 p-3 lg:order-2 lg:self-start">
          <div className="mb-1 font-mono text-xs uppercase tracking-[0.12em] text-muted">{t.chartTitle}</div>
          <TireLoadPlot lang={lang} slots={slots} show compact baselineKN={baseline.tireLoadN! / 1000} />
        </div>

        {/* thread */}
        <div className="order-2 flex flex-col gap-3 lg:order-1">
          {earlier.length > 0 && (
            <div className="rounded-2xl border border-line bg-surface/50 px-4 py-2.5">
              <div className="mb-1 font-mono text-xs uppercase tracking-[0.12em] text-muted">{t.history}</div>
              <ul className="space-y-1">
                {earlier.map((r) => (
                  <li key={r.id} className="flex flex-wrap items-center justify-between gap-x-3 text-[13px]">
                    <span className="font-mono text-ink">{t.runTitle(r.n)}</span>
                    <span className="font-mono text-[12px] text-muted">
                      {r.tireLoadN != null ? `${fmt(r.tireLoadN / 1000, 1, lang)} kN` : t.notMeasured} · {r.met}/{REQUIREMENTS_TOTAL}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={latest.id + allRuns.length}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: dur, ease: EASE_OUT }}
            >
              <ResultCard
                run={latest}
                lang={lang}
                title={headerFor(latest, allRuns.length - 1)}
                sub={allRuns.length === 1 ? t.baselineSub : undefined}
              />
            </motion.div>
          </AnimatePresence>

          {p && pid && (
            <motion.div
              key={pid}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: dur, ease: EASE_OUT, delay: reduced ? 0 : 0.15 }}
              className="rounded-2xl border border-line bg-surface p-4"
            >
              <div className="flex items-center gap-2">
                <ProposalOrb />
                <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-ink">{t.proposal}</h3>
                <span className="font-mono text-xs text-muted">· P{s.step + 1}</span>
              </div>
              <ul className="mt-2.5 space-y-1">
                {p.changes.map(([k, v]) => (
                  <li key={k} className="flex flex-wrap items-baseline gap-x-2 font-mono text-[12.5px]">
                    <span className="text-muted">{k}</span>
                    <span className="text-ink">{v}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-2.5 text-[13px] leading-relaxed text-muted">
                <span className="font-mono text-xs uppercase tracking-[0.1em] text-ink">{t.because}</span>{" "}
                <StreamText text={p.because} delay={reduced ? 0 : 120} step={28} total={520} />
              </p>
              <blockquote className="mt-2 border-l-2 border-line-strong pl-3 text-sm leading-relaxed text-ink">
                <span className="sr-only">{t.reason}: </span>
                <StreamText text={`“${p.reason}”`} delay={reduced ? 0 : 560} step={34} total={480} />
              </blockquote>

              <div className="mt-3.5 min-h-[2.5rem]">
                {s.phase === "running" ? (
                  <div className="flex items-center py-1.5" aria-hidden="true">
                    <RunningPill first={runEdited ? t.editedBy : t.approvedBy} working={t.running} />
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      ref={actionRef}
                      type="button"
                      onClick={() => approve(false)}
                      className="min-h-11 md:min-h-9 rounded-full bg-accent px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-accent-ink"
                    >
                      {t.approve}
                    </button>
                    {RESULT_OF[pid].edit && (
                      <button
                        type="button"
                        onClick={() => approve(true)}
                        className="min-h-11 md:min-h-9 rounded-full bg-surface px-4 py-1.5 text-sm font-medium text-ink ring-1 ring-ink/70 transition-colors hover:bg-paper"
                      >
                        {t.edit}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={reject}
                      className="min-h-11 md:min-h-9 rounded-full px-4 py-1.5 text-sm text-muted ring-1 ring-line-strong transition-colors hover:text-ink"
                    >
                      {t.reject}
                    </button>
                  </div>
                )}
                {RESULT_OF[pid].edit && s.phase !== "running" && (
                  <p className="mt-2 text-[12px] leading-snug text-muted">{t.editHint}</p>
                )}
                {s.phase === "rejected" && (
                  <p className="mt-2.5 flex items-start gap-2 rounded-xl bg-paper px-3 py-2 text-[13px] text-ink ring-1 ring-line">
                    <svg viewBox="0 0 16 16" className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true">
                      <circle cx="8" cy="5" r="2.6" fill="var(--color-ink)" />
                      <path d="M2.5 14.5c0-3.2 2.4-4.8 5.5-4.8s5.5 1.6 5.5 4.8Z" fill="var(--color-ink)" />
                    </svg>
                    {t.rejected}
                  </p>
                )}
              </div>
            </motion.div>
          )}

          {finished && last.tireLoadN != null && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: dur, ease: EASE_OUT, delay: reduced ? 0 : 0.15 }}
              className="rounded-2xl border border-ink/15 bg-surface p-4"
            >
              <h3 className="font-serif text-xl text-ink">{t.findingTitle}</h3>
              <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-ink">
                <li>
                  {t.finding1(
                    fmt(baseline.tireLoadN! / 1000, 1, lang),
                    fmt(last.tireLoadN / 1000, 1, lang),
                    Math.round((1 - last.tireLoadN / baseline.tireLoadN!) * 100),
                  )}
                </li>
                <li>{t.finding2(fmt(GAS_NEEDED_30S_KG, 0, lang), fmt(GAS_IN_TANK_KG, 0, lang))}</li>
                <li>{t.finding3}</li>
              </ul>
              <button
                ref={actionRef}
                type="button"
                onClick={restart}
                className="min-h-11 md:min-h-9 mt-3.5 rounded-full bg-surface px-4 py-1.5 text-sm font-medium text-ink ring-1 ring-line-strong transition-colors hover:bg-paper"
              >
                ↺ {t.restart}
              </button>
            </motion.div>
          )}
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {live}
      </p>
    </div>
  );
}
