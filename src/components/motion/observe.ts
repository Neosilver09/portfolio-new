/**
 * One shared IntersectionObserver for the "plays once when in view" effects
 * (StreamText, StatusRun, plan cards, shimmer passes). Each element is
 * unobserved as soon as it fires, so idle pages observe nothing.
 */

type Callback = () => void;

let io: IntersectionObserver | null = null;
const callbacks = new Map<Element, Callback>();

function observer(): IntersectionObserver {
  if (io) return io;
  io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const cb = callbacks.get(e.target);
        callbacks.delete(e.target);
        io?.unobserve(e.target);
        cb?.();
      }
    },
    // Fire when the element is a little inside the viewport, not at its very edge.
    { rootMargin: "0px 0px -8% 0px", threshold: 0 },
  );
  return io;
}

/** Calls `cb` once, the first time `el` enters the viewport. Returns a cleanup. */
export function observeOnce(el: Element, cb: Callback): () => void {
  if (typeof IntersectionObserver === "undefined") {
    cb();
    return () => {};
  }
  callbacks.set(el, cb);
  observer().observe(el);
  return () => {
    if (callbacks.delete(el)) io?.unobserve(el);
  };
}

export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
