import type { ReactNode } from "react";

/** Small mono label above a section title, with a dot of the AI gradient. */
export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`label-mono inline-flex items-center gap-2 text-accent-ink ${className}`}>
      <span aria-hidden="true" className="bg-ai inline-block size-1.5 rounded-full" />
      {children}
    </p>
  );
}
