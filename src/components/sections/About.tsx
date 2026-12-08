import type { Dictionary } from "@/content/types";
import { Reveal, RevealItem } from "@/components/motion/Reveal";
import { RichText } from "@/components/ui/RichText";
import { Section } from "@/components/ui/Section";

export function About({ dict }: { dict: Dictionary }) {
  const a = dict.about;
  return (
    <Section id="about" eyebrow={a.eyebrow} title={a.title}>
      <div className="grid gap-12 md:grid-cols-[1fr_16rem] md:gap-16">
        <Reveal className="max-w-[68ch] space-y-5">
          {a.paragraphs.map((p) => (
            <RevealItem as="p" key={p} className="text-[1.0625rem] leading-[1.75] text-ink/90">
              <RichText text={p} />
            </RevealItem>
          ))}
        </Reveal>
        <Reveal amount={0.3}>
          <RevealItem>
            <h3 className="label-mono text-muted">{a.languagesTitle}</h3>
          </RevealItem>
          <RevealItem as="dl" className="mt-4 divide-y divide-line border-y border-line">
            {a.languages.map((l) => (
              <div key={l.name} className="flex items-baseline justify-between py-2.5">
                <dt className="text-[0.9375rem] text-ink">{l.name}</dt>
                <dd>
                  {/^[ABC][12]$/.test(l.level) ? (
                    <span className="font-mono text-xs tracking-wide text-muted">{l.level}</span>
                  ) : (
                    <span
                      className="inline-flex items-center rounded-pill border border-line bg-surface/80 px-2 py-0.5 font-mono text-xs tracking-wide text-ink"
                    >
                      {l.level}
                    </span>
                  )}
                </dd>
              </div>
            ))}
          </RevealItem>
        </Reveal>
      </div>
    </Section>
  );
}
