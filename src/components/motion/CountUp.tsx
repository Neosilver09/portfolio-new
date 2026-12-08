"use client";

import { animate } from "motion/react";
import { useEffect, useRef } from "react";

/**
 * Shows `value` (final text in the HTML) and, on first view, counts its
 * leading number up from 0. Handles "€100K", "−94%", "1,013 kg", "0.90 vs 0.64",
 * "2 592", "0,90". Screen readers get the final value only.
 */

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

export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const p = parse(value);
    if (!el || !p || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let stop: (() => void) | undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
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
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      stop?.();
      el.textContent = value;
    };
  }, [value]);

  return (
    <span className={className}>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden="true" className="tabular-nums">
        {value}
      </span>
    </span>
  );
}
