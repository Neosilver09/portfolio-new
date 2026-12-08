"use client";

import { useEffect, useRef, type RefObject } from "react";
import { animate } from "motion/react";
import type { Locale } from "@/content/types";
import { fmt } from "./lib";
import { EASE_OUT, useReduced } from "./hooks";

interface CountOpts {
  value: number;
  decimals?: number;
  lang: Locale;
  prefix?: string;
  suffix?: string;
  /** Start counting (e.g. when in view). Before that, 0 is shown (after mount only). */
  start: boolean;
  delay?: number;
  duration?: number;
}

function useCountUp(ref: RefObject<Element | null>, o: CountOpts) {
  const reduced = useReduced();
  const { value, decimals = 0, lang, prefix = "", suffix = "", start, delay = 0, duration = 1.1 } = o;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const text = (v: number) => prefix + fmt(v, decimals, lang) + suffix;
    if (reduced) {
      el.textContent = text(value);
      return;
    }
    if (!start) {
      el.textContent = text(0);
      return;
    }
    const controls = animate(0, value, {
      duration,
      delay,
      ease: EASE_OUT,
      onUpdate: (v) => {
        el.textContent = text(v);
      },
    });
    return () => controls.stop();
  }, [ref, reduced, value, decimals, lang, prefix, suffix, start, delay, duration]);
}

/** A number that counts up once `start` is true. Server render shows the final value. */
export function CountUp(props: CountOpts & { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useCountUp(ref, props);
  const { value, decimals = 0, lang, prefix = "", suffix = "" } = props;
  return (
    <span ref={ref} className={props.className}>
      {prefix + fmt(value, decimals, lang) + suffix}
    </span>
  );
}

/** Same as CountUp, inside an SVG <text>. */
export function CountUpTspan(props: CountOpts) {
  const ref = useRef<SVGTSpanElement>(null);
  useCountUp(ref, props);
  const { value, decimals = 0, lang, prefix = "", suffix = "" } = props;
  return <tspan ref={ref}>{prefix + fmt(value, decimals, lang) + suffix}</tspan>;
}
