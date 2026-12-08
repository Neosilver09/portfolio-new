import type { ReactNode } from "react";

/** Small rounded label. `mono` for facts and stack items, `tinted` for a light wash of the context hue. */
export function Chip({
  children,
  mono = false,
  tinted = false,
  className = "",
}: {
  children: ReactNode;
  mono?: boolean;
  tinted?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-pill border px-3 py-1 text-ink ${tinted ? "border-hue/20 bg-hue-soft/50" : "border-line bg-surface/70"} ${
        mono ? "font-mono text-xs" : "text-sm"
      } ${className}`}
    >
      {children}
    </span>
  );
}
