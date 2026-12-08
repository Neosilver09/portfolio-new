import { Fragment, type CSSProperties } from "react";
import type { MorphState } from "./useMorphCycle";

const IN_STEP = 26; // ms between two words arriving
const IN_AFTER = 110; // the new line starts while the old one is leaving
const OUT_STEP = 14;

function Words({ text, base, step }: { text: string; base: number; step: number }) {
  const parts = text.split(" ");
  return (
    <>
      {parts.map((w, i) => (
        <Fragment key={i}>
          <span className="morph-w" style={{ "--d": `${base + i * step}ms` } as CSSProperties}>
            {w}
          </span>
          {i < parts.length - 1 ? " " : ""}
        </Fragment>
      ))}
    </>
  );
}

/**
 * The text of a prompt bar: the line shown, plus the line leaving while it
 * fades out. Stacked in one grid cell, so nothing around it moves. Pure CSS
 * motion (globals.css `.morph-line`). `introDelay`: the first line also
 * arrives, from first paint (hero); otherwise it is simply there.
 */
export function MorphText({
  items,
  state,
  introDelay,
  className = "",
  lineClassName,
}: {
  items: string[];
  state: MorphState;
  introDelay?: number;
  className?: string;
  /** Class of a line, from its index (e.g. muted placeholder). */
  lineClassName?: (idx: number) => string;
}) {
  const { idx, prev, gen } = state;
  const animateIn = gen > 0 || introDelay !== undefined;
  return (
    <span className={`morph ${className}`}>
      {prev !== null && (
        <span key={`out-${gen}`} className={`morph-line ${lineClassName?.(prev) ?? ""}`} data-out="">
          <Words text={items[prev]} base={0} step={OUT_STEP} />
        </span>
      )}
      <span key={`in-${gen}`} className={`morph-line ${lineClassName?.(idx) ?? ""}`} data-in={animateIn ? "" : undefined}>
        <Words text={items[idx]} base={gen > 0 ? IN_AFTER : (introDelay ?? 0)} step={IN_STEP} />
      </span>
    </span>
  );
}
