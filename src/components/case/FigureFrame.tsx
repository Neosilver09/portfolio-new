import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";

/** Framed figure with its numbered caption: "Fig. n — caption". */
export function FigureFrame({
  n,
  figureLabel,
  caption,
  children,
  glass = true,
  className = "",
}: {
  n: number;
  figureLabel: string;
  caption: string;
  children: ReactNode;
  /** Glass for media and demos; a plain paper card for charts and diagrams. */
  glass?: boolean;
  className?: string;
}) {
  return (
    <Reveal as="figure" self amount={0.1} className={className} id={`fig-${n}`}>
      <div className={glass ? "glass glass-rim rounded-[1.25rem] p-1.5 sm:p-2" : "rounded-[1.25rem] border border-line bg-surface/90 p-4 sm:p-6"}>
        <div className={glass ? "overflow-hidden rounded-[0.85rem] bg-surface" : ""}>{children}</div>
      </div>
      <figcaption className="mt-3 max-w-[68ch] px-1 text-sm leading-relaxed text-muted">
        <span className="font-mono text-xs font-medium tracking-wide text-hue-ink">
          {figureLabel} {n}
        </span>
        <span aria-hidden="true"> — </span>
        <span className="sr-only">. </span>
        {caption}
      </figcaption>
    </Reveal>
  );
}
