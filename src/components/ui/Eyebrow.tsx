import type { CSSProperties, ReactNode } from "react";
import { InView } from "@/components/motion/InView";

const SHEEN = { "--sh-base": "var(--color-accent-ink)", "--sh-peak": "var(--color-accent)" } as CSSProperties;

/**
 * Small mono label above a section title, with a dot of the AI gradient.
 * One light pass sweeps across the label when it enters view (never again).
 */
export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`label-mono inline-flex items-center gap-2 text-accent-ink ${className}`}>
      <span aria-hidden="true" className="bg-ai inline-block size-1.5 rounded-full" />
      <InView className="shimmer-once" style={SHEEN}>
        {children}
      </InView>
    </p>
  );
}
