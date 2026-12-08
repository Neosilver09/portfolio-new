"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/content/types";

/** EN | FR. Keeps the current page: swaps the first path segment. */
export function LangSwitch({
  lang,
  label,
  onNavigate,
}: {
  lang: Locale;
  label: string;
  onNavigate?: () => void;
}) {
  const pathname = usePathname() || `/${lang}`;
  const other: Locale = lang === "en" ? "fr" : "en";
  const parts = pathname.split("/");
  parts[1] = other;
  const href = parts.join("/") || `/${other}`;

  return (
    <Link
      href={href}
      hrefLang={other}
      onClick={onNavigate}
      className="inline-flex h-11 items-center md:h-9 gap-1 rounded-pill px-3 font-mono text-xs tracking-wider text-muted transition-colors hover:bg-ink/5 hover:text-ink"
    >
      <span className={lang === "en" ? "font-semibold text-ink" : ""}>EN</span>
      <span aria-hidden="true" className="text-line-strong">
        |
      </span>
      <span className={lang === "fr" ? "font-semibold text-ink" : ""}>FR</span>
      {/* Extra words after the visible text, so the accessible name starts with it (WCAG 2.5.3). */}
      <span className="sr-only" lang={other}>
        {" "}
        — {label}
      </span>
    </Link>
  );
}
