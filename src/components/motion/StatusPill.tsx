"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { observeOnce, prefersReducedMotion } from "./observe";

// useLayoutEffect warns during server rendering; this is the usual isomorphic switch.
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Small white pill with a dot of the context hue. Its label morphs through
 * `labels` (crossfade, the white background follows the label's width with a
 * clip-path, so nothing around it moves), shimmers on a working step and ends
 * on the result with a check whose stroke draws. Controlled by `step`.
 * The labels are decorative (aria-hidden); give the result to screen readers
 * elsewhere, or with `srLabel`.
 */
export function StatusPill({
  labels,
  step,
  working,
  className = "",
  srLabel,
  result = true,
}: {
  labels: string[];
  /** Index of the label shown. */
  step: number;
  /** The last label is a result: hue ink, a check that draws, no shimmer. */
  result?: boolean;
  /** Shimmer on the current label (something is running). */
  working?: boolean;
  className?: string;
  srLabel?: string;
}) {
  const pill = useRef<HTMLSpanElement>(null);
  const grid = useRef<HTMLSpanElement>(null);
  const last = result ? labels.length - 1 : -1;

  // The background hugs the current label: pill width minus the reserved
  // label width plus the current label's own width.
  useIsoLayoutEffect(() => {
    const p = pill.current;
    const g = grid.current;
    const lab = g?.children[step] as HTMLElement | undefined;
    if (!p || !g || !lab) return;
    const set = () => p.style.setProperty("--pw", `${p.offsetWidth - g.offsetWidth + lab.offsetWidth}px`);
    set();
    // Web fonts may land after the first measure.
    document.fonts?.ready.then(set).catch(() => {});
  }, [step, labels]);

  return (
    <span ref={pill} className={`status-pill ${className}`} data-done={result && step >= last ? "" : undefined}>
      {srLabel && <span className="sr-only">{srLabel}</span>}
      <span aria-hidden="true" className="status-pill-dot" />
      <span ref={grid} aria-hidden="true" className="status-pill-labels">
        {labels.map((l, i) => (
          <span
            key={i}
            className={`sp-label ${i === last ? "sp-result" : ""}`}
            data-on={i === step ? "" : undefined}
            data-past={i < step ? "" : undefined}
          >
            <span className={i === step && working && i !== last ? "text-shimmer" : ""}>{l}</span>
            {i === last && (
              <svg viewBox="0 0 12 12" className="sp-check" aria-hidden="true">
                <path d="M2.2 6.4 4.9 9 9.8 3.3" pathLength={1} />
              </svg>
            )}
          </span>
        ))}
      </span>
    </span>
  );
}

/**
 * A mini agent run (ref: an agent timeline): a thin line with one node per
 * step draws while the StatusPill steps through the working labels and lands
 * on the result, in the context hue. Plays once when in view.
 * Server HTML shows the first step; without JavaScript or under reduced
 * motion, CSS shows the finished run (`.status-run` in globals.css).
 */
export function StatusRun({ steps, className = "" }: { steps: string[]; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const last = steps.length - 1;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const timers: number[] = [];
    const stop = observeOnce(el, () => {
      if (prefersReducedMotion()) {
        setStep(last);
        return;
      }
      setRunning(true);
      for (let k = 1; k <= last; k++) {
        timers.push(
          window.setTimeout(() => {
            setStep(k);
            if (k === last) setRunning(false);
          }, 520 * k),
        );
      }
    });
    return () => {
      stop();
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [last]);

  return (
    <div ref={ref} className={`status-run ${className}`} data-step={step}>
      <span aria-hidden="true" className="status-run-line">
        {steps.map((_, i) => (
          <span key={i} className="contents">
            {i > 0 && <span className="run-seg" data-on={step >= i ? "" : undefined} />}
            <span className="run-node" data-on={step >= i ? "" : undefined} />
          </span>
        ))}
      </span>
      <StatusPill labels={steps} step={step} working={running} srLabel={steps[last]} />
    </div>
  );
}
