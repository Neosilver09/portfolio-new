"use client";

import { useEffect, useState } from "react";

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
      className="inline-flex h-11 items-center gap-2 rounded-pill border border-line-strong bg-surface/80 px-4 text-[0.9375rem] font-medium text-ink transition-colors hover:bg-surface"
    >
      <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true">
        {done ? (
          <path d="M3 8.5 6.5 12 13 4.5" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" className="text-pass" />
        ) : (
          <>
            <rect x="5" y="5" width="8.5" height="8.5" rx="2" stroke="currentColor" strokeWidth="1.4" fill="none" />
            <path d="M3 10.5V4a1.5 1.5 0 0 1 1.5-1.5H11" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          </>
        )}
      </svg>
      <span aria-live="polite">{done ? copied : copy}</span>
    </button>
  );
}
