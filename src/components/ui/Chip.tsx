import type { ReactNode } from "react";

/** Small rounded neutral label. `mono` for facts and stack items. */
export function Chip({
  children,
  mono = false,
  className = "",
}: {
  children: ReactNode;
  mono?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-pill border px-3 py-1 text-ink border-line bg-surface/80 ${
        mono ? "font-mono text-xs" : "text-sm"
      } ${className}`}
    >
      {children}
    </span>
  );
}
