import Image from "next/image";
import { manrope } from "@/app/fonts";
import type { ProjectSlug } from "@/content/types";
import { logos, projectLogo, type LogoId } from "@/lib/logos";

/**
 * An organisation logo at a given display height (px); the width follows the
 * file's proportions. Decorative by default (`alt=""`), because the name is
 * written next to it almost everywhere; pass `label` when it stands alone.
 * Files are pre-sized (SVG or 3x WebP), so they are served as they are.
 */
export function OrgLogo({ id, height, label = false, className = "" }: { id: LogoId; height: number; label?: boolean; className?: string }) {
  const logo = logos[id];
  if (!logo.on) return null;
  if (id === "piloteat") return <PiloteatWordmark size={height} label={label} className={className} />;
  if (!logo.src) return null;
  const width = Math.round((height * logo.w) / logo.h);
  return (
    <Image
      src={logo.src}
      alt={label ? logo.name : ""}
      width={width}
      height={height}
      unoptimized
      className={`block shrink-0 select-none ${className}`}
      style={{ width, height }}
      draggable={false}
    />
  );
}

/** PilotEat logo: "piloteat" in ink, then an amber period. `size` is the font size in px. */
export function PiloteatWordmark({ size = 16, label = false, className = "" }: { size?: number; label?: boolean; className?: string }) {
  return (
    <span
      className={`${manrope.className} block w-fit shrink-0 leading-none font-semibold tracking-[-0.05em] text-ink normal-case select-none ${className}`}
      style={{ fontSize: size }}
      {...(label ? { role: "img", "aria-label": "PilotEat" } : { "aria-hidden": true })}
    >
      piloteat<span className="text-[#F0B429]">.</span>
    </span>
  );
}

/** Small logo of a project's organisation, next to or above its kicker; heights are set so each mark looks the same weight. */
export function KickerLogo({ slug, className = "" }: { slug: ProjectSlug; className?: string }) {
  const id = projectLogo[slug];
  const height = id === "air-france" ? 12 : id === "piloteat" ? 17 : id === "asdl" ? 20 : 18;
  return <OrgLogo id={id} height={height} className={className} />;
}
