import type { ProjectSlug } from "@/content/types";

/**
 * Organisation logos, in one place. Files live in `public/logos/`.
 * `w` and `h` give the file's proportions (any unit): components set the
 * display height and the width follows, so a mark is never distorted.
 * Raster files are exported at 3x their largest display size.
 * `on: false` hides a logo everywhere without touching the layout.
 */

export type LogoId = "gt" | "gt-asdl" | "asdl" | "air-france" | "airbus" | "n7" | "piloteat";

export interface Logo {
  /** Organisation name, used as alt text where the name is not written next to the logo. */
  name: string;
  /** Path under `public/`; absent for the PilotEat wordmark, which is set in type. */
  src?: string;
  w: number;
  h: number;
  on: boolean;
}

export const logos: Record<LogoId, Logo> = {
  gt: { name: "Georgia Tech", src: "/logos/gt.svg", w: 135, h: 84.6, on: true },
  "gt-asdl": { name: "Georgia Tech Aerospace Systems Design Laboratory", src: "/logos/gt-asdl.svg", w: 409, h: 84.6, on: true },
  asdl: { name: "ASDL", src: "/logos/asdl.webp", w: 155, h: 72, on: true },
  "air-france": { name: "Air France", src: "/logos/air-france.webp", w: 687, h: 60, on: true },
  // Airbus: set `on` to false to hide it everywhere (Experience and the logo row).
  airbus: { name: "Airbus", src: "/logos/airbus.svg", w: 398.971, h: 73.885, on: true },
  n7: { name: "Toulouse INP-ENSEEIHT", src: "/logos/n7.webp", w: 331, h: 120, on: true },
  piloteat: { name: "PilotEat", w: 0, h: 0, on: true },
};

/** Logo shown at the start of each project's kicker. */
export const projectLogo: Record<ProjectSlug, LogoId> = {
  "engineering-studio": "asdl",
  "ai-rule-checking": "gt",
  "air-france-ml": "air-france",
  piloteat: "piloteat",
  "grand-challenges": "asdl",
};

/** Experience: one logo per employer, matched on the org name (same in both languages). */
export function jobLogo(org: string): LogoId | undefined {
  if (org.includes("Air France")) return "air-france";
  if (org.includes("Airbus")) return "airbus";
  if (org.includes("Georgia Tech")) return "gt-asdl";
  return undefined;
}

/** Education: one logo per school, matched on the school name (same in both languages). */
export function schoolLogo(name: string): LogoId | undefined {
  if (name.includes("Georgia")) return "gt";
  if (name.includes("ENSEEIHT")) return "n7";
  return undefined;
}

/** The discreet row of organisations on the home page, in order. */
export const orgRow: LogoId[] = ["gt-asdl", "air-france", "airbus"];
