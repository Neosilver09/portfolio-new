/**
 * The three cases of the "catch a wrong rule" demo. Pure functions, no React.
 * Cases 1 and 2 are simplified illustrations. Case 3 is the real DAIDALUS rounding case:
 * TCAS3D::vertical_RA (DAIDALUS C++ source, TCAS3D.cpp, and Vertical::time_coalt)
 * against Rule Card D6-a1 of the AE 8900 DAIDALUS evidence-gating study, with ZTHR = 182.88 m
 * and TCOA = 15 s as in the committed probe call (AE 8900 project, demo guide).
 * The arithmetic below runs in IEEE-754 doubles, exactly as in C++.
 */

export type CaseId = "shift" | "drop" | "daidalus";
export type Mode = "random" | "boundary";

export interface Input {
  d?: number; // distance, m (integer)
  v10?: number; // closing speed, tenths of m/s (integer, avoids float noise)
  landing?: boolean;
  sz?: number; // relative altitude, m
  vz?: number; // relative vertical speed, m/s
}

export interface CaseLogic {
  gen: (rng: () => number, mode: Mode) => Input;
  /** true = alert */
  original: (i: Input) => boolean;
  card: (i: Input) => boolean;
}

const pickFrom = <T,>(rng: () => number, xs: readonly T[]): T => xs[Math.floor(rng() * xs.length)];
const int = (rng: () => number, lo: number, hi: number) => lo + Math.floor(rng() * (hi - lo + 1));

/** Move a double by k units in the last place (magnitude). Little-endian, as in every browser. */
export function nudgeUlp(x: number, k: number): number {
  if (k === 0) return x;
  const f = new Float64Array([x]);
  const u = new Uint32Array(f.buffer);
  u[0] = (u[0] + k) >>> 0;
  return f[0];
}

export const ZTHR = 182.88;
export const TCOA = 15;

/** Original NASA logic (vertical_RA): divide, then compare. */
export function daidalusOriginal(sz: number, vz: number): boolean {
  if (Math.abs(sz) <= ZTHR) return true;
  if (Math.abs(vz) < 1e-13) return false; // almost_equals(vz, 0)
  const tcoa = -sz / vz;
  return 0 <= tcoa && tcoa <= TCOA;
}

/** The AI Rule Card D6-a1: the same test, multiplied out (no division). */
export function daidalusCard(sz: number, vz: number): boolean {
  if (Math.abs(sz) <= ZTHR) return true;
  return Math.abs(vz) >= 1e-13 && -sz * vz >= 0 && -sz * vz <= TCOA * vz * vz;
}

/** The committed counterexample of the study (probe call `vra -233.85000000000002 15.59 182.88 15`). */
export const DAIDALUS_WITNESS = { sz: -233.85000000000002, vz: 15.59 };

const D_EDGES = [0, 299, 300, 301, 1000] as const;
const V_EDGES = [0, 99, 100, 101, 300] as const;

function distSpeed(rng: () => number, mode: Mode) {
  if (mode === "random") return { d: int(rng, 0, 1000), v10: int(rng, 0, 300) };
  return {
    d: rng() < 0.8 ? pickFrom(rng, D_EDGES) : int(rng, 0, 1000),
    v10: rng() < 0.8 ? pickFrom(rng, V_EDGES) : int(rng, 0, 300),
  };
}

export const CASES: Record<CaseId, CaseLogic> = {
  shift: {
    gen: (rng, mode) => distSpeed(rng, mode),
    original: (i) => i.d! < 300 && i.v10! >= 100,
    card: (i) => i.d! < 300 && i.v10! > 100,
  },
  drop: {
    gen: (rng, mode) => ({ ...distSpeed(rng, mode), landing: rng() < 0.5 }),
    original: (i) => !i.landing && i.d! < 300 && i.v10! >= 100,
    card: (i) => i.d! < 300 && i.v10! >= 100,
  },
  daidalus: {
    gen: (rng, mode) => {
      if (mode === "random") {
        const sz = Math.round((rng() * 2 - 1) * 100000) / 100; // -1000 .. 1000 m
        const vz = Math.round((rng() * 2 - 1) * 3000) / 100 || 0.01; // -30 .. 30 m/s
        return { sz, vz };
      }
      // Near the boundaries: the altitude threshold, or a time to co-altitude of exactly TCOA
      if (rng() < 0.15) {
        return { sz: pickFrom(rng, [-ZTHR, ZTHR]), vz: int(rng, -3000, 3000) / 100 || 0.01 };
      }
      const vz = int(rng, 1220, 3000) / 100; // |sz| > ZTHR below
      const sz = nudgeUlp(-(TCOA * vz), pickFrom(rng, [-1, 0, 0, 1]));
      return { sz, vz };
    },
    original: (i) => daidalusOriginal(i.sz!, i.vz!),
    card: (i) => daidalusCard(i.sz!, i.vz!),
  },
};

export interface RunResult {
  inputs: Input[];
  same: boolean[];
  first: number; // index of the first counterexample, -1 if none
}

export function runTests(id: CaseId, mode: Mode, n: number, rng: () => number): RunResult {
  const c = CASES[id];
  const inputs: Input[] = [];
  const same: boolean[] = [];
  let first = -1;
  for (let k = 0; k < n; k++) {
    const i = c.gen(rng, mode);
    const s = c.original(i) === c.card(i);
    inputs.push(i);
    same.push(s);
    if (!s && first < 0) first = k;
  }
  return { inputs, same, first };
}
