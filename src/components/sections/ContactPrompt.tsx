"use client";

import { useRef } from "react";
import { AiOrb } from "@/components/motion/AiOrb";
import { useTypeCycle } from "@/components/motion/useTypeCycle";

/**
 * A message bar ("Write to Anishan…") whose placeholder cycles through a few
 * suggestions. The whole bar is a mailto: link; the suggestion shown becomes
 * the subject. The cycling text is aria-hidden and the link keeps a stable
 * name. Pauses on hover/focus, hidden tab, off-screen; none under reduced
 * motion. Solid white, not glass: it sits inside the glass contact panel.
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
  const { text, idx, typing } = useTypeCycle(ref, [placeholder, ...suggestions], () => 1800);
  const subject = idx > 0 ? suggestions[idx - 1] : "";
  const href = `mailto:${email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;

  return (
    <a
      ref={ref}
      href={href}
      aria-label={label}
      className="group flex w-full max-w-[34rem] items-center gap-3 rounded-pill border border-line-strong/70 bg-surface py-2 pr-2 pl-4 shadow-[0_1px_2px_rgb(16_24_40/0.05),0_12px_28px_-18px_rgb(16_24_40/0.35)] transition-[border-color,box-shadow] duration-300 hover:border-line-strong"
    >
      <AiOrb size={16} state={typing ? "thinking" : text === null ? "idle" : "done"} />
      <span aria-hidden="true" className="min-w-0 flex-1 truncate text-[0.9375rem]">
        {text === null ? (
          <span className="text-muted">{placeholder}</span>
        ) : (
          <span className={idx === 0 ? "text-muted" : "text-ink"}>{text}</span>
        )}
        <span
          className="-mr-[2px] ml-px inline-block h-[1.05em] w-[2px] translate-y-[0.18em] rounded-full bg-accent transition-opacity duration-150"
          style={{ opacity: typing ? 1 : 0 }}
        />
      </span>
      <span
        aria-hidden="true"
        className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-ink text-white transition-transform duration-300 ease-soft group-hover:-translate-y-0.5"
      >
        <svg viewBox="0 0 16 16" className="size-3.5">
          <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </a>
  );
}
