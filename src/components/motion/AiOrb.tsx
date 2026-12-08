"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { prefersReducedMotion } from "./observe";

/**
 * A small glass sphere that stands for the AI (globals.css `.ai-orb`): three
 * soft blobs of the AI gradient drift inside it on constant CSS rotations, a
 * specular highlight on top. It turns from first paint, without JavaScript.
 *   idle      slow drift
 *   thinking  the same drift, eased up to ~4x speed (never restarted)
 * The speed change eases the playback rate of the running CSS animations, so
 * the angle is continuous. Paused off-screen; static under reduced motion.
 * `calm`: smaller orbs in demos, case pages and headers, slower and softer.
 */
export type OrbState = "idle" | "thinking";

const RATE = { idle: 1, thinking: 4.2 };
const CALM = 0.7;
const EASE_MS = 600;

/* One shared IntersectionObserver pauses every orb that is off-screen. */
const visible = new WeakMap<Element, (on: boolean) => void>();
let io: IntersectionObserver | null = null;
function watch(el: Element, cb: (on: boolean) => void) {
  if (typeof IntersectionObserver === "undefined") return () => {};
  io ??= new IntersectionObserver((entries) => {
    for (const e of entries) visible.get(e.target)?.(e.isIntersecting);
  });
  visible.set(el, cb);
  io.observe(el);
  return () => {
    visible.delete(el);
    io?.unobserve(el);
  };
}

export function AiOrb({
  state = "idle",
  size = 18,
  calm = false,
  className = "",
}: {
  state?: OrbState;
  size?: number;
  calm?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const live = useRef({ rate: RATE.idle * (calm ? CALM : 1), raf: 0, anims: [] as Animation[] });

  // Collect the CSS animations once, set the start rate, pause off-screen.
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || typeof el.getAnimations !== "function") return;
    const l = live.current;
    l.anims = el.getAnimations({ subtree: true });
    for (const a of l.anims) a.playbackRate = l.rate;
    const stop = watch(el, (on) => {
      for (const a of l.anims) {
        if (on) a.play();
        else a.pause();
      }
    });
    return () => {
      stop();
      cancelAnimationFrame(l.raf);
    };
  }, []);

  // Ease the speed towards the state's rate (no restart, no jump).
  useEffect(() => {
    const l = live.current;
    if (!l.anims.length) return;
    const from = l.rate;
    const to = RATE[state] * (calm ? CALM : 1);
    if (from === to) return;
    const t0 = performance.now();
    cancelAnimationFrame(l.raf);
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / EASE_MS);
      const e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2; // ease-in-out
      l.rate = from + (to - from) * e;
      for (const a of l.anims) a.updatePlaybackRate(l.rate);
      if (k < 1) l.raf = requestAnimationFrame(tick);
    };
    l.raf = requestAnimationFrame(tick);
  }, [state, calm]);

  return (
    <span
      ref={ref}
      aria-hidden="true"
      data-calm={calm ? "" : undefined}
      className={`ai-orb ${className}`}
      style={{ "--s": `${size}px` } as CSSProperties}
    >
      <span className="orb-field">
        <i className="orb-blob" />
        <i className="orb-blob" />
        <i className="orb-blob" />
      </span>
    </span>
  );
}
