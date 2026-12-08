import type { ReactNode } from "react";

/** Small rounded label. `mono` for facts and stack items. */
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
      className={`inline-flex items-center rounded-pill border border-line bg-surface/70 px-3 py-1 text-ink ${
        mono ? "font-mono text-xs" : "text-sm"
      } ${className}`}
    >
      {children}
    </span>
  );
}
