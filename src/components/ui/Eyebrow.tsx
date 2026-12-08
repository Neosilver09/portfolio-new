import type { ReactNode } from "react";
import { InView } from "@/components/motion/InView";

/**
 * Small muted mono label above a section title.
 * One light pass sweeps across the label when it enters view (never again).
 */
export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`label-mono inline-flex items-center gap-2 text-muted ${className}`}>
      <InView className="shimmer-once">
        {children}
      </InView>
    </p>
  );
}
