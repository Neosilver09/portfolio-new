import type { Dictionary, Locale, Part } from "@/content/types";
import { Reveal, RevealItem } from "@/components/motion/Reveal";
import { BlockRenderer } from "./BlockRenderer";

export function PartSection({
  part,
  index,
  numbers,
  lang,
  ui,
}: {
  part: Part;
  index: number;
  numbers: number[][];
  lang: Locale;
  ui: Dictionary["ui"];
}) {
  const num = String(index + 1).padStart(2, "0");
  const id = `part-${num}`;
  return (
    <section aria-labelledby={`${id}-title`} id={id} className="relative isolate py-12 sm:py-16">
      {/* A node on a thin rail beside the text column; the rail draws as the
          part scrolls in (CSS scroll-driven, simply shown without support). */}
      <span aria-hidden="true" className="pointer-events-none absolute top-[7.1rem] bottom-0 -z-10 left-[calc(50%-23.5rem)] hidden w-px lg:block">
        <span className="part-rail absolute inset-0 bg-gradient-to-b from-line-strong via-line to-transparent" />
        <span className="part-node absolute -top-[4px] -left-[4px] size-[9px] rounded-full border-2 border-paper bg-hue shadow-[0_0_0_1px_color-mix(in_srgb,var(--hue)_35%,transparent)]" />
      </span>
      <Reveal as="header" className="mx-auto mb-8 w-full max-w-[42rem]">
        <RevealItem className="flex items-baseline gap-4 border-t border-line pt-6">
          <span className="font-mono text-sm font-medium text-hue-ink tabular-nums" aria-hidden="true">
            {num}
          </span>
          <h2 id={`${id}-title`} className="font-serif text-[1.875rem] leading-tight tracking-[-0.02em] text-ink sm:text-[2.25rem]">
            <span className="sr-only">{num} </span>
            {part.title}
          </h2>
        </RevealItem>
      </Reveal>
      <div className="space-y-10">
        {part.blocks.map((block, b) => (
          <BlockRenderer key={b} block={block} numbers={numbers[b]} lang={lang} ui={ui} />
        ))}
      </div>
    </section>
  );
}
