import { Chart, Diagram } from "@/components/charts";
import { Demo } from "@/demos";
import { MediaView } from "@/components/media/MediaView";
import { Reveal, RevealItem } from "@/components/motion/Reveal";
import { MetricCard } from "@/components/ui/MetricCard";
import { RichText } from "@/components/ui/RichText";
import { media } from "@/content/media";
import type { Block, Dictionary, Locale } from "@/content/types";
import { FigureFrame } from "./FigureFrame";

const TEXT = "mx-auto w-full max-w-[42rem]";
const WIDE = "mx-auto w-full max-w-[60rem]";

export function BlockRenderer({
  block,
  numbers,
  lang,
  ui,
}: {
  block: Block;
  numbers: number[];
  lang: Locale;
  ui: Dictionary["ui"];
}) {
  switch (block.type) {
    case "text":
      return (
        <Reveal className={`${TEXT} space-y-5`} stagger={0.06}>
          {block.paragraphs.map((p) => (
            <RevealItem as="p" key={p} className="text-[1.0625rem] leading-[1.75] text-ink/90">
              <RichText text={p} />
            </RevealItem>
          ))}
        </Reveal>
      );

    case "list":
      return (
        <Reveal as="ul" className={`${TEXT} space-y-3`} stagger={0.05}>
          {block.items.map((it) => (
            <RevealItem as="li" key={it} className="relative pl-6 text-[1.0625rem] leading-[1.7] text-ink/90">
              <span aria-hidden="true" className="absolute top-[0.72em] left-0 size-1.5 rounded-full bg-faint" />
              <RichText text={it} />
            </RevealItem>
          ))}
        </Reveal>
      );

    case "metrics":
      return (
        <Reveal as="ul" className={`${WIDE} grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4`}>
          {block.items.map((m) => (
            <RevealItem as="li" key={m.label}>
              <MetricCard metric={m} sourceLabel={ui.source} glass={false} size="md" />
            </RevealItem>
          ))}
        </Reveal>
      );

    case "figure": {
      const grid = block.layout === "grid" && block.media.length > 1;
      return (
        <div className={`${WIDE} ${grid ? "grid items-start gap-6 md:grid-cols-2" : "space-y-10"}`}>
          {block.media.map((ref, i) => (
            <FigureFrame
              key={ref.id}
              n={numbers[i]}
              figureLabel={ui.figure}
              caption={ref.caption ?? media[ref.id].caption[lang]}
            >
              <MediaView
                id={ref.id}
                lang={lang}
                ui={ui}
                quality={85}
                sizes={grid ? "(min-width: 768px) 470px, 100vw" : "(min-width: 1024px) 960px, 100vw"}
              />
            </FigureFrame>
          ))}
        </div>
      );
    }

    case "chart":
      return (
        <FigureFrame n={numbers[0]} figureLabel={ui.figure} caption={block.caption} glass={false} className={WIDE}>
          <Chart id={block.id} lang={lang} />
        </FigureFrame>
      );

    case "diagram":
      return (
        <FigureFrame n={numbers[0]} figureLabel={ui.figure} caption={block.caption} glass={false} className={WIDE}>
          <Diagram id={block.id} lang={lang} />
        </FigureFrame>
      );

    case "scope": {
      // Where the work stands: built and working / shown in experiments / not done yet.
      const cols = [
        { label: ui.scopeBuilt, items: block.built, dot: "bg-pass" },
        { label: ui.scopeShown, items: block.shown, dot: "bg-hue" },
        { label: ui.scopeNext, items: block.next, dot: "border border-line-strong bg-transparent" },
      ].filter((c) => c.items.length > 0);
      return (
        <Reveal
          as="div"
          className={`${WIDE} grid overflow-hidden rounded-card border border-line bg-surface/90 shadow-[0_1px_2px_rgb(16_24_40/0.04),0_16px_40px_-28px_rgb(16_24_40/0.35)] md:grid-cols-3 md:divide-x md:divide-line`}
          stagger={0.08}
        >
          {cols.map((c, i) => (
            <RevealItem key={c.label} as="section" className={`p-5 sm:p-6 ${i > 0 ? "border-t border-line md:border-t-0" : ""}`}>
              <h3 className="label-mono flex items-center gap-2.5 text-ink">
                <span aria-hidden="true" className={`inline-block size-2.5 rounded-full ${c.dot}`} />
                {c.label}
              </h3>
              <ul className="mt-4 space-y-3">
                {c.items.map((it) => (
                  <li key={it} className="text-[0.9375rem] leading-relaxed text-ink/90">
                    <RichText text={it} />
                  </li>
                ))}
              </ul>
            </RevealItem>
          ))}
        </Reveal>
      );
    }

    case "demo":
      // `#demo-<id>` is the target of the hero's "Show me a working demo".
      return (
        <div id={`demo-${block.id}`}>
          <FigureFrame n={numbers[0]} figureLabel={ui.figure} caption={block.caption} className={WIDE}>
            <div className="p-3 sm:p-5">
              <Demo id={block.id} lang={lang} />
            </div>
          </FigureFrame>
        </div>
      );
  }
}
