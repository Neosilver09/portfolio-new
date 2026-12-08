import type { Locale } from "@/content/types";

/** Narrow no-break space, used in French before % : ? ! and as the thousands separator. */
export const NNBSP = " ";

/** Real minus sign for display. */
export const MINUS = "−";

/**
 * Deterministic number formatting (identical on server and client, unlike Intl in edge cases).
 * en: 1,234.5   fr: 1 234,5 (narrow no-break space, decimal comma).
 */
export function fmt(n: number, decimals: number, lang: Locale, opts: { sign?: boolean } = {}): string {
  const neg = n < 0;
  const fixed = Math.abs(n).toFixed(decimals);
  const [int, frac] = fixed.split(".");
  const group = lang === "fr" ? NNBSP : ",";
  const intGrouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, group);
  const body = frac ? intGrouped + (lang === "fr" ? "," : ".") + frac : intGrouped;
  if (neg && Number(fixed) !== 0) return MINUS + body;
  if (opts.sign && n > 0) return "+" + body;
  return body;
}

/** Shortest round-trip representation of a double (e.g. 15.000000000000002), with a real minus sign. */
export function exact(n: number): string {
  const s = String(n);
  return s.startsWith("-") ? MINUS + s.slice(1) : s;
}

/** mulberry32: small seeded PRNG, so "random" states are identical on every render. */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
