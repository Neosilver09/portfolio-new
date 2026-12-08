import Image from "next/image";
import { media } from "@/content/media";
import type { Dictionary, Locale, MediaId } from "@/content/types";
import { AutoVideo } from "./AutoVideo";

interface MediaViewProps {
  id: MediaId;
  lang: Locale;
  ui: Pick<Dictionary["ui"], "play" | "pause">;
  sizes: string;
  className?: string;
  /** Above the fold: preload the image / video metadata. */
  eager?: boolean;
  quality?: 75 | 85;
}

/** An image (next/image) or a muted autoplay-on-view clip from `media.ts`. */
export function MediaView({ id, lang, ui, sizes, className = "", eager = false, quality = 75 }: MediaViewProps) {
  const m = media[id];
  if (m.kind === "video") {
    return (
      <AutoVideo
        src={m.src}
        srcSmall={m.srcSmall}
        poster={m.poster}
        sizes={sizes}
        width={m.width}
        height={m.height}
        label={m.alt[lang]}
        playLabel={ui.play}
        pauseLabel={ui.pause}
        className={className}
        eager={eager}
      />
    );
  }
  return (
    <Image
      src={m.src}
      alt={m.alt[lang]}
      width={m.width}
      height={m.height}
      sizes={sizes}
      quality={quality}
      preload={eager}
      className={`block h-auto w-full ${className}`}
    />
  );
}
