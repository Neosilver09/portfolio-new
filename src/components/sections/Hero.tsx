import Link from "next/link";
import { Fragment, type CSSProperties, type ReactNode } from "react";
import type { Dictionary, Locale } from "@/content/types";
import { RichSegments, parseRich, type RichSegment } from "@/components/ui/RichText";
import { heroFactHues, hueClass } from "@/lib/projectColors";
import { HeroPrompt } from "./HeroPrompt";

// Timeline in ms from first paint. Pure CSS (globals.css, `.hero-type`,
// `.hero-think` and `.hero-in`), so it starts with the server HTML, not after
// hydration, and everything is fully visible by about 1.45 s.
const TYPE_START = 40;
const TYPE_MS = 240; // the whole prompt
const THINK_START = 300; // a short "Thinking…" beat
const HEAD_START = 560;
const HEAD_WORD_MS = 42;
const SUB_START = 800;
const SUB_WORD_MS = 20;
const FACTS_START = 920;
const FACT_MS = 50;
const CTA_START = 1000;
const MEDIA_START = 1040;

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
 * types itself, the orb turns while a short "Thinking…" passes, then the
 * answer streams in word by word. Reduced motion shows the final state at once
 * (globals.css); without JavaScript it still plays, since it is CSS only.
 * Afterwards the prompt bar cycles through recruiter questions (HeroPrompt).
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
        {/* Prompt bar, on a soft warm -> cool aura (radial gradients, no blur layer) */}
        <div className="relative isolate">
          <div aria-hidden="true" className="hero-aura hero-in pointer-events-none absolute -inset-x-6 -inset-y-10 -z-10 sm:-inset-x-12" />
          <HeroPrompt
            lang={lang}
            prompt={hero.prompt}
            questions={hero.questions}
            askLabel={hero.askLabel}
            typeStart={TYPE_START}
            typeMs={TYPE_MS}
          />
        </div>

        {/* Answer */}
        <div className="relative mt-8 sm:mt-10">
          <p aria-hidden="true" className="hero-think absolute -top-7 left-1 text-sm sm:-top-8 sm:left-2" style={at(THINK_START)}>
            <span className="hero-think-text">{hero.thinking}</span>
          </p>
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
