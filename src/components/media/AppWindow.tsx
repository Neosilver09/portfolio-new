import type { ReactNode } from "react";

/** A glass "app window": title bar with three dots, content, a faint reflection. */
export function AppWindow({ title, children, className = "" }: { title?: string; children: ReactNode; className?: string }) {
  return (
    <div className={`glass glass-rim rounded-[1.5rem] p-1.5 sm:p-2 ${className}`}>
      <div className="flex items-center gap-1.5 px-3 pt-1.5 pb-2.5" aria-hidden="true">
        <span className="size-2.5 rounded-full bg-[#f0a29a]" />
        <span className="size-2.5 rounded-full bg-[#f2cf87]" />
        <span className="size-2.5 rounded-full bg-[#9fd8a6]" />
        {title && <span className="ml-3 truncate font-mono text-[0.6875rem] tracking-wide text-muted">{title}</span>}
      </div>
      <div className="relative overflow-hidden rounded-[1.05rem] border border-black/5 bg-surface">
        {children}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(115deg, rgb(255 255 255 / 0.16) 0%, rgb(255 255 255 / 0.05) 28%, rgb(255 255 255 / 0) 42%)",
          }}
        />
      </div>
    </div>
  );
}
