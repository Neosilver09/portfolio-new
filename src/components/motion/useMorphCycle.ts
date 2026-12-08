"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { prefersReducedMotion } from "./observe";

/** One question every ~4 s: a short "thinking" glow, the morph, a rest. */
const PERIOD_MS = 4000;
/** The glow is up before the words move, and fades once they have landed. */
const SWAP_AT = 320;
const THINK_MS = 1250;
/** The leaving line is unmounted once its words are gone. */
const OUT_MS = 520;
/** The glow's fade-out (globals.css `.ai-glow`, 0.42 s). */
const FADE_MS = 460;

export type MorphState = {
  /** Index of the item shown. */
  idx: number;
  /** Index of the item leaving, while it fades out. */
  prev: number | null;
  /** Bumped at each change: keys the lines so their CSS animations restart. */
  gen: number;
  /** A change is under way: the bar glows and the orb speeds up. */
  thinking: boolean;
  /** The glow is turning: while thinking, and while it fades out after. */
  glow: boolean;
};

/**
 * Cycles a prompt bar through `items` (every ~4 s): the bar starts
 * "thinking", the old line morphs out and the next one in, the glow fades.
 * React renders only at those few steps, never per frame; the motion itself
 * is CSS (globals.css `.morph-line`, `.ai-bar`). Pauses on hover and focus
 * inside `ref`, when the tab is hidden and when `ref` is off-screen (a change
 * already started finishes); does nothing under reduced motion.
 */
export function useMorphCycle(
  ref: RefObject<HTMLElement | null>,
  count: number,
  /** Delay before the first change, from mount (ms). */
  firstDelay: () => number,
) {
  const [s, setS] = useState<MorphState>({ idx: 0, prev: null, gen: 0, thinking: false, glow: false });
  const delayRef = useRef(firstDelay);

  useEffect(() => {
    const el = ref.current;
    if (!el || count < 2 || prefersReducedMotion()) return;
    const flags = { hover: false, focus: false, hidden: document.hidden, off: false };
    const paused = () => flags.hover || flags.focus || flags.hidden || flags.off;
    const sub: number[] = [];
    let next: number | undefined;
    let busy = false;

    const schedule = (ms: number) => {
      window.clearTimeout(next);
      next = window.setTimeout(change, ms);
    };

    function change() {
      if (paused() || busy) return; // `set` resumes it
      busy = true;
      sub.splice(0); // the previous change's timers have all fired
      setS((p) => ({ ...p, thinking: true, glow: true }));
      sub.push(
        window.setTimeout(() => setS((p) => ({ ...p, idx: (p.idx + 1) % count, prev: p.idx, gen: p.gen + 1 })), SWAP_AT),
        window.setTimeout(() => setS((p) => ({ ...p, prev: null })), SWAP_AT + OUT_MS),
        window.setTimeout(() => {
          setS((p) => ({ ...p, thinking: false }));
          busy = false;
          if (!paused()) schedule(PERIOD_MS - THINK_MS);
        }, THINK_MS),
        window.setTimeout(() => setS((p) => (p.thinking ? p : { ...p, glow: false })), THINK_MS + FADE_MS),
      );
    }

    const set = (k: keyof typeof flags, v: boolean) => {
      const was = paused();
      flags[k] = v;
      if (paused()) window.clearTimeout(next);
      else if (was && !busy) schedule(PERIOD_MS / 2);
    };
    const onEnter = (e: PointerEvent) => e.pointerType === "mouse" && set("hover", true);
    const onLeave = (e: PointerEvent) => e.pointerType === "mouse" && set("hover", false);
    const onFocusIn = () => set("focus", true);
    const onFocusOut = () => set("focus", false);
    const onVisibility = () => set("hidden", document.hidden);
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("focusin", onFocusIn);
    el.addEventListener("focusout", onFocusOut);
    document.addEventListener("visibilitychange", onVisibility);
    // Kept while mounted: cycling stops whenever the bar leaves the screen.
    const io = new IntersectionObserver(([e]) => set("off", !e.isIntersecting));
    io.observe(el);
    schedule(delayRef.current());

    return () => {
      window.clearTimeout(next);
      sub.forEach((t) => window.clearTimeout(t));
      io.disconnect();
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("focusin", onFocusIn);
      el.removeEventListener("focusout", onFocusOut);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [ref, count]);

  return s;
}
