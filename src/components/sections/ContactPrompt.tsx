"use client";

import { useRef } from "react";
import { AiOrb } from "@/components/motion/AiOrb";
import { MorphText } from "@/components/motion/MorphText";
import { useMorphCycle } from "@/components/motion/useMorphCycle";

/**
 * A message bar ("Write to Anishan…") that matches the hero's prompt bar: the
 * same orb, glow and morph. Its placeholder cycles through a few suggestions;
 * the whole bar is a mailto: link and the suggestion shown becomes the
 * subject. The cycling text is aria-hidden and the link keeps a stable name.
 * Pauses on hover/focus, hidden tab, off-screen; none under reduced motion.
 */
export function ContactPrompt({
  email,
  placeholder,
  label,
  suggestions,
}: {
  email: string;
  placeholder: string;
  label: string;
  suggestions: string[];
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const items = [placeholder, ...suggestions];
  const state = useMorphCycle(ref, items.length, () => 1800);
  const subject = state.idx > 0 ? suggestions[state.idx - 1] : "";
  const href = `mailto:${email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;

  return (
    <a
      ref={ref}
      href={href}
      aria-label={label}
      data-thinking={state.thinking ? "" : undefined}
      data-glow={state.glow ? "" : undefined}
      className="ai-bar glass glass-live glass-rim group flex w-full max-w-[34rem] items-center gap-3 rounded-[1.75rem] py-2 pr-2 pl-4"
    >
      <span aria-hidden="true" className="ai-bloom" />
      <span aria-hidden="true" className="ai-glow" />
      <AiOrb size={20} state={state.thinking ? "thinking" : "idle"} />
      <span aria-hidden="true" className="min-w-0 flex-1 py-1 text-[0.9375rem] leading-snug">
        <MorphText items={items} state={state} lineClassName={(i) => (i === 0 ? "text-muted" : "text-ink")} />
      </span>
      <span
        aria-hidden="true"
        className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-ink text-white transition-transform duration-300 ease-soft group-hover:-translate-y-0.5"
      >
        <svg viewBox="0 0 16 16" className="size-4">
          <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </a>
  );
}
