import { Chart, Diagram } from "@/components/charts";
import { MediaView } from "@/components/media/MediaView";
import type { Dictionary, Locale, Visual } from "@/content/types";

/**
 * Renders a card cover: media, chart or diagram. Chart and diagram covers are
 * not interactive and let clicks through to the card's full-card link.
 */
export function VisualView({
  visual,
  lang,
  ui,
  sizes,
}: {
  visual: Visual;
  lang: Locale;
  ui: Dictionary["ui"];
  sizes: string;
}) {
  if (visual.kind === "media") {
    return <MediaView id={visual.media.id} lang={lang} ui={ui} sizes={sizes} />;
  }
  if (visual.kind === "chart") {
    return (
      <div className="pointer-events-none relative p-4 sm:p-5">
        <Chart id={visual.id} lang={lang} />
      </div>
    );
  }
  return (
    <div className="pointer-events-none relative p-4 sm:p-5">
      <Diagram id={visual.id} lang={lang} />
    </div>
  );
}
