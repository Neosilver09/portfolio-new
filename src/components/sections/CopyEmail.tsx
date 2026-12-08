"use client";

import { useEffect, useState } from "react";

/**
 * Copies the email. The label morphs like a status pill: "Copy email"
 * crossfades into "Copied" (both stacked, so the button keeps its width)
 * while a check draws. Screen readers hear the new label once (polite).
 */
export function CopyEmail({ email, copy, copied }: { email: string; copy: string; copied: string }) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!done) return;
    const t = window.setTimeout(() => setDone(false), 2200);
    return () => window.clearTimeout(t);
  }, [done]);

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setDone(true);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button
      type="button"
      onClick={onCopy}
      className="hue-teal inline-flex h-11 items-center gap-2 rounded-pill border border-line-strong bg-surface/80 px-4 text-[0.9375rem] font-medium text-ink transition-colors hover:bg-surface"
    >
      <span aria-hidden="true" className="relative grid size-4 place-items-center">
        <svg
          viewBox="0 0 16 16"
          className={`col-start-1 row-start-1 size-4 transition-[opacity,transform] duration-300 ease-soft ${done ? "scale-75 opacity-0" : ""}`}
        >
          <rect x="5" y="5" width="8.5" height="8.5" rx="2" stroke="currentColor" strokeWidth="1.4" fill="none" />
          <path d="M3 10.5V4a1.5 1.5 0 0 1 1.5-1.5H11" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        </svg>
        <svg viewBox="0 0 16 16" className="col-start-1 row-start-1 size-4 text-hue-ink">
          <path
            d="M3 8.5 6.5 12 13 4.5"
            pathLength={1}
            stroke="currentColor"
            strokeWidth="1.7"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={1}
            strokeDashoffset={done ? 0 : 1}
            className="transition-[stroke-dashoffset] duration-400 ease-soft"
          />
        </svg>
      </span>
      <span aria-hidden="true" className="grid">
        <span className={`col-start-1 row-start-1 transition-[opacity,transform] duration-300 ease-soft ${done ? "-translate-y-1 opacity-0" : ""}`}>
          {copy}
        </span>
        <span
          className={`col-start-1 row-start-1 text-hue-ink transition-[opacity,transform] duration-300 ease-soft ${done ? "" : "translate-y-1 opacity-0"}`}
        >
          {copied}
        </span>
      </span>
      <span className="sr-only" aria-live="polite">
        {done ? copied : copy}
      </span>
    </button>
  );
}
