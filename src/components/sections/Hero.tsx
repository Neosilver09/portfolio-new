import Link from "next/link";
import { Fragment, type CSSProperties, type ReactNode } from "react";
import type { Dictionary, Locale } from "@/content/types";
import { RichSegments, parseRich, type RichSegment } from "@/components/ui/RichText";
import { heroFactHues, hueClass } from "@/lib/projectColors";

// Timeline in ms from first paint. Pure CSS (globals.css, `.hero-type` and
// `.hero-in`), so it starts with the server HTML, not after hydration, and
// everything is fully visible by about 1.2 s.
const TYPE_START = 40;
const TYPE_MS = 240; // the whole prompt
const HEAD_START = 280;
const HEAD_WORD_MS = 45;
const SUB_START = 520;
const SUB_WORD_MS = 20;
const FACTS_START = 640;
const FACT_MS = 50;
const CTA_START = 720;
const MEDIA_START = 760;

const at = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

/** Split marked-up text into words, each word keeping its highlight segments. */
function richWords(text: string): RichSegment[][] {
  const words: RichSegment[][] = [[]];
  for (const seg of parseRich(text)) {
    seg.text.split(" ").forEach((part, j) => {
      if (j > 0) words.push([]);
      if (part) words[words.length - 1].push({ text: part, kind: seg.kind });
    });
  }
  return words.filter((w) => w.length > 0);
}

/**
 * The "AI answer" moment. The full final text is in the server HTML: the prompt
 * types itself, then the answer streams in word by word. Reduced motion shows
 * the final state at once (globals.css); without JavaScript it still plays,
 * since it is CSS only.
 */
export function Hero({
  lang,
  hero,
  children,
}: {
  lang: Locale;
  hero: Dictionary["hero"];
  /** The media window, rendered by the server. */
  children: ReactNode;
}) {
  // The one highlight of the headline (`**…**` in the content) gets the AI gradient.
  const headWords = richWords(hero.headline);
  const subWords = hero.subline.split(" ");

  return (
    <section aria-labelledby="hero-title" className="relative mx-auto w-full max-w-[1120px] px-5 pt-28 sm:px-8 sm:pt-36">
      <div className="relative max-w-[48rem]">
        {/* Prompt bar */}
        <div className="glass glass-rim flex items-center gap-3 rounded-pill py-2 pr-2 pl-4 sm:pl-5">
          <svg viewBox="0 0 20 20" className="size-4 shrink-0 text-violet" aria-hidden="true">
            <path
              d="M10 1.5c.4 3.9 2.6 6.1 6.5 6.5-3.9.4-6.1 2.6-6.5 6.5-.4-3.9-2.6-6.1-6.5-6.5 3.9-.4 6.1-2.6 6.5-6.5Z"
              fill="currentColor"
            />
            <circle cx="16" cy="15.5" r="1.6" fill="currentColor" opacity=".6" />
          </svg>
          <p className="min-w-0 flex-1 overflow-hidden whitespace-nowrap text-[0.9375rem] text-ink sm:text-base">
            <span
              className="hero-type"
              style={
                {
                  "--hero-chars": `${hero.prompt.length}ch`,
                  "--hero-steps": hero.prompt.length,
                  animationDelay: `${TYPE_START}ms`,
                  animationDuration: `${TYPE_MS}ms`,
                } as CSSProperties
              }
            >
              {hero.prompt}
            </span>
            <span
              aria-hidden="true"
              className="hero-caret -mr-[2px] inline-block h-[1.1em] w-[2px] translate-y-[0.2em] rounded-full bg-accent"
            />
          </p>
          <span aria-hidden="true" className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-ink text-white">
            <svg viewBox="0 0 16 16" className="size-3.5">
              <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>

        {/* Answer */}
        <div className="relative mt-8 sm:mt-10">
          <h1
            id="hero-title"
            className="font-serif text-[2.5rem] leading-[1.05] font-normal tracking-[-0.025em] text-ink sm:text-[3.5rem] lg:text-[4.25rem]"
          >
            {headWords.map((w, i) => (
              <span key={i}>
                <span className="hero-in hero-word inline-block" style={at(HEAD_START + i * HEAD_WORD_MS)}>
                  {w.map((seg, k) =>
                    seg.kind === "plain" ? (
                      <Fragment key={k}>{seg.text}</Fragment>
                    ) : (
                      <span key={k} className="text-ai-ink">
                        {seg.text}
                      </span>
                    ),
                  )}
                </span>
                {i < headWords.length - 1 ? " " : ""}
              </span>
            ))}
          </h1>

          <p className="mt-5 max-w-[38rem] text-lg leading-relaxed text-muted sm:text-xl">
            {subWords.map((w, i) => (
              <span key={i}>
                <span className="hero-in inline-block" style={at(SUB_START + i * SUB_WORD_MS)}>
                  {w}
                </span>
                {i < subWords.length - 1 ? " " : ""}
              </span>
            ))}
          </p>

          <ul className="mt-6 flex flex-wrap gap-2">
            {hero.facts.map((f, i) => {
              const hue = heroFactHues[i] ?? "blue";
              return (
                <li
                  key={f}
                  className={`${hueClass[hue]} hero-in inline-flex items-center gap-2 rounded-pill border bg-hue-soft ${i === 0 ? "border-hue/50" : "border-hue/25"} px-3 py-1 font-mono text-xs text-hue-ink [&_.hl]:m-0 [&_.hl]:bg-transparent [&_.hl]:p-0 [&_.hl]:font-semibold`}
                  style={at(FACTS_START + i * FACT_MS)}
                >
                  {hue === "teal" && <span aria-hidden="true" className="live-dot" />}
                  <span>
                    <RichSegments segments={parseRich(f)} />
                  </span>
                </li>
              );
            })}
          </ul>

          <div className="hero-in mt-8 flex flex-wrap gap-3" style={at(CTA_START)}>
            <Link
              href={`/${lang}#work`}
              className="inline-flex h-11 items-center gap-2 rounded-pill bg-ink px-5 text-[0.9375rem] font-medium text-paper shadow-[0_8px_24px_-12px_rgb(26_26_26/0.6)] transition-transform duration-300 ease-soft hover:-translate-y-0.5"
            >
              {hero.ctaWork}
              <span aria-hidden="true">↓</span>
            </Link>
            <Link
              href={`/${lang}#contact`}
              className="inline-flex h-11 items-center rounded-pill border border-line-strong bg-surface/70 px-5 text-[0.9375rem] font-medium text-ink transition-colors hover:bg-surface"
            >
              {hero.ctaContact}
            </Link>
          </div>
        </div>
      </div>

      <div className="hero-in mt-12 sm:mt-14" style={at(MEDIA_START)}>
        {children}
      </div>
    </section>
  );
}
