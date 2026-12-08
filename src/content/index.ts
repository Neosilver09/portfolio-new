import type { Dictionary, Locale, Project, ProjectSlug } from "./types";
import { en } from "./en";
import { fr } from "./fr";

export type { Dictionary, Locale, Project, ProjectSlug } from "./types";

export const locales: Locale[] = ["en", "fr"];

const dictionaries: Record<Locale, Dictionary> = { en, fr };

export function hasLocale(x: string): x is Locale {
  return (locales as string[]).includes(x);
}

export function getDictionary(lang: Locale): Dictionary {
  return dictionaries[lang];
}

/** Display order of the case studies (same as the order in each dictionary). */
export const projectSlugs: ProjectSlug[] = [
  "engineering-studio",
  "ai-rule-checking",
  "air-france-ml",
  "piloteat",
  "grand-challenges",
];

export function getProject(lang: Locale, slug: string): Project | undefined {
  return dictionaries[lang].projects.find((p) => p.slug === slug);
}
