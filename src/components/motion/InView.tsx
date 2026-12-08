"use client";

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";
import { observeOnce } from "./observe";

type Tag = "span" | "div" | "p" | "section" | "ul" | "ol" | "dl" | "header";

/**
 * Sets `data-shown` on its element the first time it enters the viewport.
 * The children are server rendered; the effect itself is pure CSS keyed on
 * `[data-shown]` (globals.css), so this is the only JavaScript involved.
 * Without JavaScript or under reduced motion, CSS shows the final state.
 */
export function InView({
  as = "span",
  children,
  className,
  style,
  ...data
}: {
  as?: Tag;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
} & { [key: `data-${string}`]: string | number | boolean | undefined }) {
  const ref = useRef<HTMLElement>(null);
  const Comp = as as ElementType;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return observeOnce(el, () => el.setAttribute("data-shown", ""));
  }, []);

  return (
    <Comp ref={ref} className={className} style={style} {...data}>
      {children}
    </Comp>
  );
}
