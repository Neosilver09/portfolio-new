"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

/**
 * Reveal-on-scroll, "like content being generated": fade + small rise (plus a
 * light blur from md up), children staggered, once. CSS transitions driven by one IntersectionObserver
 * per group (cheap, no re-render). The final state is forced by CSS under
 * reduced motion and without JavaScript (see `[data-reveal]` in globals.css).
 */

type Tag = "div" | "section" | "header" | "ul" | "ol" | "li" | "p" | "dl" | "article" | "figure";

interface RevealProps {
  children: ReactNode;
  as?: Tag;
  className?: string;
  id?: string;
  /** Delay between children (s). */
  stagger?: number;
  /** Delay before the first child (s). */
  delay?: number;
  /** Also animate this element itself (for a single block). */
  self?: boolean;
  /** Fraction of the element that must be visible. */
  amount?: number;
}

export function Reveal({
  children,
  as = "div",
  className,
  id,
  stagger = 0.08,
  delay = 0,
  self = false,
  amount = 0.15,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const Comp = as as ElementType;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const show = () => {
      const items = self ? [el] : Array.from(el.querySelectorAll<HTMLElement>("[data-reveal]"));
      items.forEach((item, i) => {
        item.style.transitionDelay = `${Math.round((delay + i * stagger) * 1000)}ms`;
        item.setAttribute("data-shown", "");
      });
    };
    if (!("IntersectionObserver" in window)) return show();
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          show();
          io.disconnect();
        }
      },
      // A tall element can never be `amount` visible: cap the threshold.
      { threshold: Math.min(amount, (window.innerHeight * 0.9) / Math.max(1, el.offsetHeight)) },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [self, delay, stagger, amount]);

  return (
    <Comp ref={ref} id={id} className={className} data-reveal={self ? "" : undefined}>
      {children}
    </Comp>
  );
}

interface RevealItemProps {
  children?: ReactNode;
  as?: Tag;
  className?: string;
  id?: string;
}

/** A child of `Reveal` that takes part in the stagger. */
export function RevealItem({ children, as = "div", className, id }: RevealItemProps) {
  const Comp = as as ElementType;
  return (
    <Comp id={id} className={className} data-reveal="">
      {children}
    </Comp>
  );
}
