"use client";

import { useSyncExternalStore } from "react";
import { useReducedMotion } from "motion/react";

const noop = () => () => {};

/** false during SSR and hydration, true afterwards (no setState in an effect). */
export function useMounted(): boolean {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
}

/**
 * Reduced-motion preference that is safe for hydration: always false until mounted,
 * so the first client render equals the server render.
 */
export function useReduced(): boolean {
  const mounted = useMounted();
  const reduced = useReducedMotion();
  return mounted && reduced === true;
}

export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const PHONE = "(max-width: 639px)";
const subscribePhone = (cb: () => void) => {
  const mq = window.matchMedia(PHONE);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

/** Phone-width viewport (false on the server and at hydration). */
export function usePhone(): boolean {
  return useSyncExternalStore(
    subscribePhone,
    () => window.matchMedia(PHONE).matches,
    () => false,
  );
}
