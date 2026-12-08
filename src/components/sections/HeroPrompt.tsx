"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/content/types";
import { AiOrb } from "@/components/motion/AiOrb";
import { MorphText } from "@/components/motion/MorphText";
import { useMorphCycle } from "@/components/motion/useMorphCycle";

/** The first answer is done by ~1.5 s from first paint; the first question then rests ~3 s. */
const ANSWER_MS = 1500;
const FIRST_CYCLE_MS = 4500;

// On a fresh load the CSS timeline started at first paint; after a client
// navigation it starts at mount.
const firstDelay = () => {
  const now = performance.now();
  return now < 3000 ? Math.max(800, FIRST_CYCLE_MS - now) : FIRST_CYCLE_MS;
};

/** `#contact` -> `/en#contact`, `/work/x` -> `/en/work/x`. */
const localHref = (lang: Locale, href: string) => `/${lang}${href}`;

/**
 * The hero's glass prompt bar. The first question arrives word by word from
 * first paint while the bar glows (CSS only, works without JavaScript). Then
 * the bar cycles through recruiter questions: a short Apple-Intelligence-like
 * glow, the old question morphs out and the next one in. Its send button
 * links to the part of the site that answers the question shown.
 *
 * Cycling pauses on hover and focus, when the tab is hidden and when the bar
 * is off-screen; there is none under reduced motion. The cycling text is
 * aria-hidden: screen readers get the first question and a link with a
 * stable name.
 */
export function HeroPrompt({
  lang,
  prompt,
  questions,
  askLabel,
  introDelay,
}: {
  lang: Locale;
  prompt: string;
  questions: { text: string; href: string }[];
  askLabel: string;
  /** First paint -> the first question's words start (ms). */
  introDelay: number;
}) {
  const items = [{ text: prompt, href: "#work" }, ...questions];
  const barRef = useRef<HTMLDivElement>(null);
  const state = useMorphCycle(barRef, items.length, firstDelay);
  // The orb works while the first answer streams (fresh load only); the
  // CSS-only intro glow is dropped once it has played.
  const [intro, setIntro] = useState(true);
  // Markup does not depend on it (only the orb's speed), so no hydration mismatch.
  const [answering, setAnswering] = useState(() => typeof performance !== "undefined" && performance.now() < ANSWER_MS);
  useEffect(() => {
    const left = Math.max(0, ANSWER_MS - performance.now());
    const a = window.setTimeout(() => setAnswering(false), left);
    const b = window.setTimeout(() => setIntro(false), left + 300);
    return () => {
      window.clearTimeout(a);
      window.clearTimeout(b);
    };
  }, []);

  return (
    <div
      ref={barRef}
      data-intro={intro ? "" : undefined}
      data-thinking={state.thinking ? "" : undefined}
      data-glow={state.glow ? "" : undefined}
      className="ai-bar glass glass-live glass-rim flex items-center gap-3 rounded-[1.75rem] py-2 pr-2 pl-4 sm:pl-5"
    >
      <span aria-hidden="true" className="ai-bloom" />
      <span aria-hidden="true" className="ai-glow" />
      <AiOrb state={state.thinking || answering ? "thinking" : "idle"} size={22} />
      <p className="min-w-0 flex-1 py-1 text-[0.9375rem] leading-snug text-ink sm:text-base">
        <span className="sr-only">{prompt}</span>
        <span aria-hidden="true">
          <MorphText items={items.map((q) => q.text)} state={state} introDelay={introDelay} />
        </span>
      </p>
      <Link
        href={localHref(lang, items[state.idx].href)}
        aria-label={askLabel}
        className="relative inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-ink text-white transition-transform duration-300 ease-soft after:absolute after:-inset-1 after:content-[''] hover:-translate-y-0.5"
      >
        <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true">
          <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Link>
    </div>
  );
}
