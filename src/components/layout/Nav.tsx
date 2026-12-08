"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Dictionary, Locale } from "@/content/types";
import { LangSwitch } from "./LangSwitch";

/** Floating liquid-glass pill. Tightens on scroll; a glass sheet on phones. */
export function Nav({ lang, nav, label }: { lang: Locale; nav: Dictionary["nav"]; label: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const navRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);
  const followed = useRef(false); // closed by following a link in the sheet

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile sheet: Escape or a click outside closes it. Focus moves into the
  // sheet when it opens, and back to the menu button when it closes.
  useEffect(() => {
    if (open) {
      wasOpen.current = true;
      sheetRef.current?.querySelector<HTMLElement>("a, button")?.focus();
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") setOpen(false);
      };
      const onPointer = (e: PointerEvent) => {
        if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(false);
      };
      window.addEventListener("keydown", onKey);
      document.addEventListener("pointerdown", onPointer);
      return () => {
        window.removeEventListener("keydown", onKey);
        document.removeEventListener("pointerdown", onPointer);
      };
    }
    if (wasOpen.current) {
      wasOpen.current = false;
      // Not when a link was followed: the page moves to its target instead.
      if (!followed.current) buttonRef.current?.focus();
      followed.current = false;
    }
  }, [open]);

  const links = [
    { href: `/${lang}#work`, label: nav.work },
    { href: `/${lang}#experience`, label: nav.experience },
    { href: `/${lang}#about`, label: nav.about },
    { href: `/${lang}#contact`, label: nav.contact },
  ];

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-[max(0.75rem,env(safe-area-inset-left))] pt-[max(0.75rem,env(safe-area-inset-top))] sm:pt-[max(1rem,env(safe-area-inset-top))]">
      <nav
        ref={navRef}
        aria-label={label}
        className={`glass glass-live glass-rim pointer-events-auto relative flex w-full max-w-[44rem] items-center justify-between rounded-pill transition-[padding,max-width,box-shadow] duration-500 ease-soft ${
          scrolled ? "py-1 pr-1 pl-2 md:max-w-[40rem]" : "py-1.5 pr-1.5 pl-2.5"
        }`}
      >
        <Link
          href={`/${lang}`}
          className="flex items-center gap-2.5 rounded-pill py-1 pr-2 text-ink"
          onClick={() => setOpen(false)}
        >
          <span
            aria-hidden="true"
            className="inline-flex size-8 items-center justify-center rounded-full bg-ink font-serif text-[0.9rem] font-medium tracking-tight text-white"
          >
            AS
          </span>
          <span className="sr-only text-[0.9375rem] font-medium tracking-tight sm:not-sr-only">Anishan Sebanathan</span>
        </Link>

        <ul className="hidden items-center md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="inline-flex h-9 items-center rounded-pill px-3 text-sm text-muted transition-colors hover:bg-ink/5 hover:text-ink"
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li className="ml-1 border-l border-line pl-1">
            <LangSwitch lang={lang} label={nav.switchLabel} />
          </li>
        </ul>

        <div className="flex items-center md:hidden">
          <LangSwitch lang={lang} label={nav.switchLabel} />
          <button
            ref={buttonRef}
            type="button"
            aria-expanded={open}
            aria-controls="nav-sheet"
            onClick={() => setOpen((o) => !o)}
            className="inline-flex h-11 items-center gap-2 rounded-pill px-3 text-sm font-medium text-ink hover:bg-ink/5"
          >
            <span>{open ? nav.close : nav.menu}</span>
            <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true">
              {open ? (
                <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              ) : (
                <path d="M2.5 5.5h11M2.5 10.5h11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              ref={sheetRef}
              id="nav-sheet"
              initial={reduce ? false : { opacity: 0, y: -8, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6, filter: "blur(4px)" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-[calc(100%+0.5rem)] rounded-card border border-line bg-[rgb(255_255_255/0.96)] p-2 shadow-[0_24px_48px_-16px_rgb(16_24_40/0.25)] md:hidden"
            >
              <ul>
                {links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      onClick={() => {
                        followed.current = true;
                        setOpen(false);
                      }}
                      className="block rounded-xl px-4 py-3 font-serif text-xl tracking-tight text-ink hover:bg-ink/5"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
