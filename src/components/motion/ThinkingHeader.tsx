"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AiOrb } from "./AiOrb";
import { observeOnce, prefersReducedMotion } from "./observe";
import { ShimmerText } from "./ShimmerText";

/**
 * A heading row with the orb: when it enters view, the orb turns and a short
 * status ("Summarizing…") shimmers for `ms`, then the orb settles and the
 * status fades away. The status is decorative (aria-hidden) and absent from
 * the server HTML, so without JavaScript only the heading shows.
 */
export function ThinkingHeader({
  children,
  status,
  ms = 450,
  className = "",
}: {
  children: ReactNode;
  status: string;
  ms?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"idle" | "working" | "done">("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timer: number | undefined;
    const stop = observeOnce(el, () => {
      if (prefersReducedMotion()) return;
      setPhase("working");
      timer = window.setTimeout(() => setPhase("done"), ms);
    });
    return () => {
      stop();
      window.clearTimeout(timer);
    };
  }, [ms]);

  return (
    <div ref={ref} className={`flex items-center gap-2.5 ${className}`}>
      <AiOrb tone="hue" size={16} state={phase === "working" ? "thinking" : phase === "done" ? "done" : "idle"} />
      {children}
      <span
        aria-hidden="true"
        className={`text-[0.8125rem] transition-opacity duration-300 ease-soft ${phase === "working" ? "opacity-100" : "opacity-0"}`}
      >
        {phase !== "idle" && <ShimmerText active={phase === "working"}>{status}</ShimmerText>}
      </span>
    </div>
  );
}
