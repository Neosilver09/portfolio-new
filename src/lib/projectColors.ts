import type { ProjectSlug } from "@/content/types";

/**
 * Highlight colour, in one place. Each hue is a class from globals.css that
 * sets `--hue`, `--hue-ink` and `--hue-soft` for everything inside it; the
 * components then use `text-hue-ink`, `bg-hue-soft`, `bg-hue`, and the
 * `**text**` markers of the content take the same colour.
 * Class names are written out in full so Tailwind sees them.
 */

export type Hue = "blue" | "violet" | "teal" | "amber" | "coral";

export const hueClass: Record<Hue, string> = {
  blue: "hue-blue",
  violet: "hue-violet",
  teal: "hue-teal",
  amber: "hue-amber",
  coral: "hue-coral",
};

export const projectHue: Record<ProjectSlug, Hue> = {
  "engineering-studio": "blue",
  "ai-rule-checking": "violet",
  "air-france-ml": "teal",
  piloteat: "amber",
  "grand-challenges": "coral", // wildfire
};

export const projectHueClass = (slug: ProjectSlug) => hueClass[projectHue[slug]];

/** The four proof numbers under the hero, in order: each takes the hue of its project. */
export const proofHues: Hue[] = [
  projectHue["engineering-studio"], // 94%
  projectHue["ai-rule-checking"], // 93%
  projectHue["air-france-ml"], // €100K
  projectHue["air-france-ml"], // 40 days → 3 h
];

/** Hero facts, in order: degree and GPA, availability, citizenship. */
export const heroFactHues: Hue[] = ["blue", "teal", "violet"];

/** Experience: one hue per employer, matched on the org name (same in both languages). */
export function jobHue(org: string): Hue {
  if (org.includes("Air France")) return projectHue["air-france-ml"];
  if (org.includes("Airbus")) return "amber";
  return "blue"; // Georgia Tech ASDL
}

/** Metric chips of a job, in order: each takes the hue of the project it comes from. */
export function jobMetricHues(org: string): Hue[] {
  if (org.includes("Georgia Tech")) return [projectHue["engineering-studio"], projectHue["ai-rule-checking"]];
  const h = jobHue(org);
  return [h, h, h];
}

/** Skill groups, in order: AI & Agents, Programming, Infrastructure & Tools, Engineering Domain. */
export const skillHues: Hue[] = ["violet", "blue", "teal", "amber"];
