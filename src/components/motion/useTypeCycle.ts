"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { prefersReducedMotion } from "./observe";

const PAUSE_MS = 3000;
const TYPE_MS = 36;
const ERASE_MS = 16;

/**
 * Cycles a prompt bar through `items`: rest ~3 s, erase, type the next one.
 * `text` is null until the first erase, so the server markup stays as is.
 * Pauses on hover and focus inside `ref`, when the tab is hidden and when
 * `ref` is off-screen; does nothing under reduced motion.
 */
export function useTypeCycle(
  ref: RefObject<HTMLElement | null>,
  items: string[],
  /** Delay before the first erase, from mount (ms). */
  firstDelay: () => number,
) {
  const [text, setText] = useState<string | null>(null);
  const [idx, setIdx] = useState(0);
  const [typing, setTyping] = useState(false);
  const itemsRef = useRef(items);
  const delayRef = useRef(firstDelay);

  useEffect(() => {
    const el = ref.current;
    const list = itemsRef.current;
    if (!el || list.length < 2 || prefersReducedMotion()) return;
    const s = { idx: 0, text: list[0], phase: "rest" as "rest" | "erase" | "type" };
    const flags = { hover: false, focus: false, hidden: document.hidden, off: false };
    const paused = () => flags.hover || flags.focus || flags.hidden || flags.off;
    let timer: number | undefined;
    const schedule = (ms: number) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(step, ms);
    };

    function step() {
      if (paused()) return; // `set` resumes it
      if (s.phase === "rest") {
        s.phase = "erase";
        setText(s.text);
        setTyping(true);
        schedule(ERASE_MS);
      } else if (s.phase === "erase") {
        if (s.text.length > 0) {
          s.text = s.text.slice(0, -1);
          setText(s.text);
          schedule(ERASE_MS);
        } else {
          s.idx = (s.idx + 1) % list.length;
          s.phase = "type";
          setIdx(s.idx);
          schedule(140);
        }
      } else if (s.text.length < list[s.idx].length) {
        s.text = list[s.idx].slice(0, s.text.length + 1);
        setText(s.text);
        schedule(TYPE_MS);
      } else {
        s.phase = "rest";
        setTyping(false);
        schedule(PAUSE_MS);
      }
    }

    const set = (k: keyof typeof flags, v: boolean) => {
      flags[k] = v;
      if (v) window.clearTimeout(timer);
      else if (!paused()) schedule(s.phase === "rest" ? PAUSE_MS / 2 : TYPE_MS);
    };
    const onEnter = () => set("hover", true);
    const onLeave = () => set("hover", false);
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
      window.clearTimeout(timer);
      io.disconnect();
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("focusin", onFocusIn);
      el.removeEventListener("focusout", onFocusOut);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [ref]);

  return { text, idx, typing };
}
