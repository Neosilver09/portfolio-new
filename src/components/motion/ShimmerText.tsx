import type { ReactNode } from "react";

/**
 * A status label with the "thinking" sheen: a soft light band sweeping across
 * muted text (muted <-> ink, both >= 4.5:1 on paper). The sheen runs only
 * while `active`; otherwise the label is plain muted text.
 */
export function ShimmerText({
  active,
  children,
  className = "",
  restClassName = "text-muted",
}: {
  active: boolean;
  children: ReactNode;
  className?: string;
  /** Colour when not active. */
  restClassName?: string;
}) {
  return <span className={`${active ? "text-shimmer" : restClassName} ${className}`}>{children}</span>;
}
