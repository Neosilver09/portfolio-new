import type { Dictionary } from "@/content/types";
import { Reveal, RevealItem } from "@/components/motion/Reveal";
import { Section } from "@/components/ui/Section";
import { Chip } from "@/components/ui/Chip";
import { hueClass, skillHues } from "@/lib/projectColors";

export function Skills({ dict }: { dict: Dictionary }) {
  const s = dict.skills;
  return (
    <Section id="skills" eyebrow={s.eyebrow} title={s.title}>
      <Reveal className="grid gap-x-12 gap-y-10 md:grid-cols-2" stagger={0.06}>
        {s.groups.map((g, i) => (
          <RevealItem key={g.name} className={hueClass[skillHues[i] ?? "blue"]}>
            <h3 className="label-mono inline-flex items-center gap-2 text-hue-ink">
              <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-hue" />
              {g.name}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {g.items.map((it) => (
                <li key={it}>
                  <Chip tinted>{it}</Chip>
                </li>
              ))}
            </ul>
          </RevealItem>
        ))}
      </Reveal>
    </Section>
  );
}
