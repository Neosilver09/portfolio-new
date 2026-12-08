"use client";

import Link from "next/link";
import { useRef, type CSSProperties } from "react";
import type { Locale } from "@/content/types";
import { AiOrb } from "@/components/motion/AiOrb";
import { useTypeCycle } from "@/components/motion/useTypeCycle";

/** First erase, counted from first paint: the answer is done by ~1.5 s, then the question rests ~3 s. */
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
 * The hero's glass prompt bar. The first question types itself in CSS from
 * first paint (works without JavaScript). Once the answer has streamed, the
 * bar cycles through recruiter questions (erase, type, rest ~3 s), and its
 * send button links to the part of the site that answers the question shown.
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
  typeStart,
  typeMs,
}: {
  lang: Locale;
  prompt: string;
  questions: { text: string; href: string }[];
  askLabel: string;
  /** CSS typing of the first question (ms from first paint). */
  typeStart: number;
  typeMs: number;
}) {
  const items = [{ text: prompt, href: "#work" }, ...questions];
  const barRef = useRef<HTMLDivElement>(null);
  const { text, idx, typing } = useTypeCycle(
    barRef,
    items.map((q) => q.text),
    firstDelay,
  );

  return (
    <div ref={barRef} className="glass glass-rim flex items-center gap-3 rounded-pill py-2 pr-2 pl-4 sm:pl-5">
      <AiOrb state={typing ? "thinking" : text === null ? "intro" : "done"} size={18} />
      <p className="min-w-0 flex-1 overflow-hidden whitespace-nowrap text-[0.9375rem] text-ink sm:text-base">
        <span className="sr-only">{prompt}</span>
        <span aria-hidden="true">
          {text === null ? (
            <span
              className="hero-type"
              style={
                {
                  "--hero-chars": `${prompt.length}ch`,
                  "--hero-steps": prompt.length,
                  animationDelay: `${typeStart}ms`,
                  animationDuration: `${typeMs}ms`,
                } as CSSProperties
              }
            >
              {prompt}
            </span>
          ) : (
            <span className="inline-block max-w-full overflow-hidden text-ellipsis align-bottom">{text}</span>
          )}
          <span
            className={`${text === null ? "hero-caret" : ""} -mr-[2px] inline-block h-[1.1em] w-[2px] translate-y-[0.2em] rounded-full bg-accent transition-opacity duration-150`}
            style={text === null ? undefined : { opacity: typing ? 1 : 0 }}
          />
        </span>
      </p>
      <Link
        href={localHref(lang, items[idx].href)}
        aria-label={askLabel}
        className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-ink text-white transition-transform duration-300 ease-soft hover:-translate-y-0.5"
      >
        <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
          <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Link>
    </div>
  );
}
