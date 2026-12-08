"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { useReduced } from "@/components/charts/hooks";
import { media } from "@/content/media";
import type { Locale, MediaId } from "@/content/types";

export interface GalleryItem {
  id: MediaId;
  caption: string;
  n: number;
}

interface GalleryProps {
  items: GalleryItem[];
  lang: Locale;
  figureLabel: string;
  closeLabel: string;
  previousLabel: string;
  nextLabel: string;
}

/** Thumbnail grid; a native <dialog> lightbox (Esc closes, arrows navigate). */
export function Gallery({ items, lang, figureLabel, closeLabel, previousLabel, nextLabel }: GalleryProps) {
  const reduced = useReduced();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const swipeX = useRef<number | null>(null);
  const [index, setIndex] = useState<number | null>(null);

  const open = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const step = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + items.length) % items.length)),
    [items.length],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => setIndex(null);
    const onKey = (e: KeyboardEvent) => {
      // Leave arrow keys to a video and its controls (seek, volume).
      const target = e.target as Element | null;
      if (target?.closest?.("video, audio")) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        step(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        step(-1);
      }
    };
    dialog.addEventListener("close", onClose);
    dialog.addEventListener("keydown", onKey);
    return () => {
      dialog.removeEventListener("close", onClose);
      dialog.removeEventListener("keydown", onKey);
    };
  }, [step]);

  const current = index === null ? null : items[index];
  const cm = current ? media[current.id] : null;

  return (
    <>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {items.map((item, i) => {
          const m = media[item.id];
          const thumb = m.kind === "video" ? m.poster ?? m.src : m.src;
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => open(i)}
                className="group block w-full text-left"
                aria-haspopup="dialog"
              >
                <span className="relative block overflow-hidden rounded-xl border border-line bg-surface">
                  <Image
                    src={thumb}
                    alt={m.alt[lang]}
                    width={m.width}
                    height={m.height}
                    sizes="(min-width: 640px) 33vw, 50vw"
                    className="aspect-[4/3] h-auto w-full object-cover transition-transform duration-500 ease-soft group-hover:scale-[1.03]"
                  />
                  {m.kind === "video" && (
                    <span className="glass absolute right-2 bottom-2 inline-flex size-7 items-center justify-center rounded-full">
                      <svg viewBox="0 0 16 16" className="ml-0.5 size-3" aria-hidden="true">
                        <path d="M4 2.6v10.8a.8.8 0 0 0 1.2.7l8.6-5.4a.8.8 0 0 0 0-1.4L5.2 1.9A.8.8 0 0 0 4 2.6Z" fill="currentColor" />
                      </svg>
                    </span>
                  )}
                </span>
                <span className="mt-2 block text-sm leading-snug text-muted">
                  <span className="font-mono text-xs font-medium text-ink">
                    {figureLabel} {item.n}
                  </span>{" "}
                  <span className="line-clamp-2">{item.caption}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={current ? `${figureLabel} ${current.n}` : undefined}
        className="m-auto max-h-[92dvh] w-[min(1100px,94vw)] overflow-visible bg-transparent p-0 backdrop:bg-ink/55 backdrop:backdrop-blur-sm"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        {current && cm && (
          <figure className="glass overflow-hidden rounded-card p-2 sm:p-3">
            <div
              className="touch-pan-y overflow-hidden rounded-xl bg-ink/5"
              // Swipe left / right on touch screens to change figure.
              onPointerDown={(e) => {
                if (e.pointerType !== "mouse") swipeX.current = e.clientX;
              }}
              onPointerUp={(e) => {
                const x0 = swipeX.current;
                swipeX.current = null;
                if (x0 === null) return;
                const dx = e.clientX - x0;
                if (Math.abs(dx) > 48) step(dx < 0 ? 1 : -1);
              }}
              onPointerCancel={() => {
                swipeX.current = null;
              }}
            >
              {cm.kind === "video" ? (
                <video
                  key={current.id}
                  className="mx-auto block max-h-[70dvh] w-auto max-w-full"
                  width={cm.width}
                  height={cm.height}
                  poster={cm.poster}
                  controls
                  autoPlay={!reduced}
                  muted
                  loop
                  playsInline
                  aria-label={cm.alt[lang]}
                >
                  <source src={cm.src} type="video/mp4" />
                </video>
              ) : (
                <Image
                  key={current.id}
                  src={cm.src}
                  alt={cm.alt[lang]}
                  width={cm.width}
                  height={cm.height}
                  sizes="94vw"
                  quality={85}
                  className="mx-auto block h-auto max-h-[70dvh] w-auto max-w-full object-contain"
                />
              )}
            </div>
            <figcaption className="flex flex-wrap items-start justify-between gap-3 px-2 pt-3 pb-1">
              <p className="max-w-[68ch] text-sm leading-relaxed text-muted">
                <span className="font-mono text-xs font-medium text-ink">
                  {figureLabel} {current.n} —
                </span>{" "}
                {current.caption}
              </p>
              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label={`${previousLabel}, ${figureLabel} ${items[(index! - 1 + items.length) % items.length].n}`}
                  className="inline-flex size-11 items-center justify-center rounded-full border border-line text-ink hover:bg-ink/5 md:size-9"
                >
                  <span aria-hidden="true">←</span>
                </button>
                <span className="font-mono text-xs text-muted tabular-nums">
                  {(index ?? 0) + 1}/{items.length}
                </span>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label={`${nextLabel}, ${figureLabel} ${items[(index! + 1) % items.length].n}`}
                  className="inline-flex size-11 items-center justify-center rounded-full border border-line text-ink hover:bg-ink/5 md:size-9"
                >
                  <span aria-hidden="true">→</span>
                </button>
                <button
                  type="button"
                  onClick={close}
                  autoFocus
                  className="ml-1 min-h-11 rounded-pill border border-line-strong px-4 py-1.5 text-sm md:min-h-9 font-medium text-ink hover:bg-ink/5"
                >
                  {closeLabel}
                </button>
              </div>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}
