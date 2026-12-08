"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/components/motion/observe";

interface AutoVideoProps {
  src: string;
  /** Lighter encode for phones. */
  srcSmall?: string;
  poster?: string;
  /** Poster widths on the page (next/image `sizes`). */
  sizes: string;
  width: number;
  height: number;
  /** Accessible description of the clip. */
  label: string;
  playLabel: string;
  pauseLabel: string;
  className?: string;
  /** Above the fold: the poster is preloaded (LCP) and the clip starts after load. */
  eager?: boolean;
}

/* Only one clip autoplays at a time: the last one that came into view. */
let current: HTMLVideoElement | null = null;

/**
 * Muted looping clip that plays only while visible. The poster is a
 * responsive next/image under the video (small on phones, lazy below the
 * fold, visible without JavaScript); the video itself is `preload="none"`, so
 * nothing of it loads until it is near the viewport and about to play. Under
 * reduced motion it does not autoplay: the poster shows with a play button.
 * A play/pause control is always available (WCAG 2.2.2).
 */
export function AutoVideo({
  src,
  srcSmall,
  poster,
  sizes,
  width,
  height,
  label,
  playLabel,
  pauseLabel,
  className = "",
  eager = false,
}: AutoVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  // Set once the user presses the control: then visibility no longer drives playback.
  const userChoice = useRef<"play" | "pause" | null>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    // React does not reflect `muted` as an attribute; set the property too.
    video.muted = true;
    video.defaultMuted = true;
    if (prefersReducedMotion()) return;

    const autoplay = () => {
      if (current && current !== video && !current.paused) current.pause();
      current = video;
      video.play().catch(() => {});
    };
    let io: IntersectionObserver | undefined;
    const start = () => {
      io = new IntersectionObserver(
        ([entry]) => {
          if (userChoice.current) return;
          if (entry.isIntersecting) autoplay();
          else if (!video.paused) video.pause();
        },
        { threshold: 0.4 },
      );
      io.observe(video);
    };
    // Above the fold, let the page finish loading first (LCP, first input).
    let idle: number | undefined;
    const onLoad = () => {
      idle = window.setTimeout(start, 400);
    };
    if (!eager || document.readyState === "complete") start();
    else window.addEventListener("load", onLoad, { once: true });
    return () => {
      io?.disconnect();
      window.clearTimeout(idle);
      window.removeEventListener("load", onLoad);
      if (current === video) current = null;
    };
  }, [eager]);

  function toggle() {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      userChoice.current = "play";
      if (current && current !== video) current.pause();
      current = video;
      video.play().catch(() => {});
    } else {
      userChoice.current = "pause";
      video.pause();
    }
  }

  return (
    <div className={`group/video relative ${className}`} style={{ aspectRatio: `${width} / ${height}` }}>
      {poster && (
        <Image
          src={poster}
          alt=""
          width={width}
          height={height}
          sizes={sizes}
          preload={eager}
          loading={eager ? "eager" : "lazy"}
          className="absolute inset-0 block size-full object-cover"
        />
      )}
      <video
        ref={ref}
        className={`relative block size-full transition-opacity duration-300 ${playing ? "opacity-100" : "opacity-0"}`}
        width={width}
        height={height}
        muted
        loop
        playsInline
        preload="none"
        aria-label={label}
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        {srcSmall && <source src={srcSmall} type="video/mp4" media="(max-width: 767px)" />}
        <source src={src} type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? pauseLabel : playLabel}
        className={`absolute right-3 bottom-3 z-10 inline-flex size-11 items-center justify-center rounded-full border border-line bg-surface/90 text-ink shadow-[0_4px_12px_-4px_rgb(16_24_40/0.25)] transition-opacity duration-300 hover:opacity-100 focus-visible:opacity-100 md:size-9 ${
          playing ? "opacity-0 group-hover/video:opacity-90 [@media(hover:none)]:opacity-80" : "opacity-95"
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
