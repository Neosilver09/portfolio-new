"use client";

import { animate } from "motion/react";
import { useEffect, useRef } from "react";
import { observeOnce, prefersReducedMotion } from "./observe";

/**
 * Shows `value` (final text in the HTML) and, on first view, counts its
 * leading number up from 0. Handles "€100K", "−94%", "1,013 kg", "0.90 vs 0.64",
 * "2 592", "0,90". Screen readers get the final value only.
 * With `skeleton`, a soft placeholder bar shimmers for a moment when the
 * number enters view, then resolves into it and the count-up starts
 * (`[data-skel]` in globals.css; final state without JS / reduced motion).
 */

/** How long the placeholder "loads" before the number appears (ms). */
const SKELETON_MS = 380;

interface Parsed {
  prefix: string;
  target: number;
  decimals: number;
  group: string;
  decimal: string;
  rest: string;
}

function parse(value: string): Parsed | null {
  const m = value.match(/^([^\d]*?)(\d(?:[\d   ,.]*\d)?)([\s\S]*)$/);
  if (!m) return null;
  const [, prefix, raw, rest] = m;
  // Find the decimal separator: a final "," or "." not followed by exactly 3 digits.
  let decimal = ".";
  let group = "";
  let intPart = raw;
  let fracPart = "";
  const lastSep = raw.search(/[.,](\d+)$/);
  if (lastSep >= 0) {
    const digitsAfter = raw.length - lastSep - 1;
    const sep = raw[lastSep];
    const isGroup = digitsAfter === 3 && !/^0[.,]/.test(raw) && raw.slice(0, lastSep).replace(/\D/g, "").length <= 3;
    if (!isGroup) {
      decimal = sep;
      intPart = raw.slice(0, lastSep);
      fracPart = raw.slice(lastSep + 1);
    }
  }
  const groupMatch = intPart.match(/[   ,.]/);
  if (groupMatch) group = groupMatch[0];
  const target = Number.parseFloat(`${intPart.replace(/\D/g, "")}.${fracPart || "0"}`);
  if (!Number.isFinite(target) || target === 0) return null;
  return { prefix, target, decimals: fracPart.length, group, decimal, rest };
}

function format(n: number, p: Parsed): string {
  const fixed = n.toFixed(p.decimals);
  const [int, frac] = fixed.split(".");
  const grouped = p.group ? int.replace(/\B(?=(\d{3})+(?!\d))/g, p.group) : int;
  return `${p.prefix}${grouped}${frac ? p.decimal + frac : ""}${p.rest}`;
}

export function CountUp({ value, className, skeleton = false }: { value: string; className?: string; skeleton?: boolean }) {
  const wrap = useRef<HTMLSpanElement>(null);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const box = wrap.current;
    const el = ref.current;
    const p = parse(value);
    if (!box || !el || prefersReducedMotion()) return;
    let stop: (() => void) | undefined;
    let timer: number | undefined;
    const count = () => {
      if (!p) return;
      const controls = animate(0, p.target, {
        duration: Math.min(1.6, 0.8 + p.target / 2000),
        ease: [0.22, 1, 0.36, 1],
        onUpdate: (v) => {
          el.textContent = format(v, p);
        },
        onComplete: () => {
          el.textContent = value;
        },
      });
      stop = () => controls.stop();
    };
    const unobserve = observeOnce(box, () => {
      if (!skeleton) return count();
      box.setAttribute("data-phase", "load");
      timer = window.setTimeout(() => {
        box.setAttribute("data-phase", "shown");
        count();
      }, SKELETON_MS);
    });
    return () => {
      unobserve();
      window.clearTimeout(timer);
      stop?.();
      el.textContent = value;
    };
  }, [value, skeleton]);

  return (
    <span className={className}>
      <span className="sr-only">{value}</span>
      <span ref={wrap} aria-hidden="true" data-skel={skeleton ? "" : undefined}>
        {skeleton && <span className="skel-bar" />}
        <span ref={ref} className={`tabular-nums ${skeleton ? "skel-val" : ""}`}>
          {value}
        </span>
      </span>
    </span>
  );
}
