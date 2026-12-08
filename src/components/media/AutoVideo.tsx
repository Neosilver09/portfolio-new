"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

interface AutoVideoProps {
  src: string;
  poster?: string;
  width: number;
  height: number;
  /** Accessible description of the clip. */
  label: string;
  playLabel: string;
  pauseLabel: string;
  className?: string;
  /** Load metadata early (above the fold). */
  eager?: boolean;
}

/**
 * Muted looping clip that plays only while visible. Under reduced motion it
 * does not autoplay: the poster shows with a play button. A small play/pause
 * control is always available (WCAG 2.2.2).
 */
export function AutoVideo({
  src,
  poster,
  width,
  height,
  label,
  playLabel,
  pauseLabel,
  className = "",
  eager = false,
}: AutoVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  // Set once the user presses the control: then visibility no longer drives playback.
  const userChoice = useRef<"play" | "pause" | null>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    // React does not reflect `muted` as an attribute; set the property too.
    video.muted = true;
    video.defaultMuted = true;
    if (reduce) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (userChoice.current === "pause") return;
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [reduce]);

  function toggle() {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      userChoice.current = "play";
      video.play().catch(() => {});
    } else {
      userChoice.current = "pause";
      video.pause();
    }
  }

  return (
    <div className={`group/video relative ${className}`}>
      <video
        ref={ref}
        className="block h-auto w-full bg-line/40"
        style={{ aspectRatio: `${width} / ${height}` }}
        width={width}
        height={height}
        poster={poster}
        muted
        loop
        playsInline
        preload={eager ? "metadata" : "none"}
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src={src} type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? pauseLabel : playLabel}
        className={`absolute right-3 bottom-3 z-10 inline-flex border border-line bg-surface/90 shadow-[0_4px_12px_-4px_rgb(16_24_40/0.25)] size-9 items-center justify-center rounded-full text-ink transition-opacity duration-300 hover:opacity-100 focus-visible:opacity-100 ${
          playing ? "opacity-0 group-hover/video:opacity-90" : "opacity-95"
        }`}
      >
        {playing ? (
          <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
            <rect x="3.5" y="2.5" width="3" height="11" rx="1" fill="currentColor" />
            <rect x="9.5" y="2.5" width="3" height="11" rx="1" fill="currentColor" />
          </svg>
        ) : (
          <svg viewBox="0 0 16 16" className="ml-0.5 size-3.5" aria-hidden="true">
            <path d="M4 2.6v10.8a.8.8 0 0 0 1.2.7l8.6-5.4a.8.8 0 0 0 0-1.4L5.2 1.9A.8.8 0 0 0 4 2.6Z" fill="currentColor" />
          </svg>
        )}
      </button>
    </div>
  );
}
