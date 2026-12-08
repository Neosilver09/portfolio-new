import type { Dictionary, Project } from "@/content/types";
import { Reveal, RevealItem } from "@/components/motion/Reveal";
import { RichText } from "@/components/ui/RichText";

export function Abstract({ project, ui }: { project: Project; ui: Dictionary["ui"] }) {
  const rows = [
    { label: ui.problem, text: project.summary.problem },
    { label: ui.built, text: project.summary.built },
    { label: ui.result, text: project.summary.result },
  ];
  return (
    <section aria-labelledby="abstract-title" className="mx-auto w-full max-w-[42rem] py-12 sm:py-16">
      <Reveal stagger={0.08}>
        <RevealItem>
          <h2 id="abstract-title" className="label-mono text-muted">
            {ui.abstract}
          </h2>
        </RevealItem>
        <RevealItem as="p" className="mt-4 font-serif text-[1.3125rem] leading-[1.6] tracking-[-0.005em] text-ink sm:text-[1.4375rem]">
          <RichText text={project.abstract} />
        </RevealItem>
        <RevealItem as="dl" className="mt-8 space-y-4 border-l-2 border-hue/35 pl-5">
          {rows.map((r) => (
            <div key={r.label} className="sm:grid sm:grid-cols-[8.5rem_1fr] sm:gap-4">
              <dt className="label-mono pt-1 text-hue-ink">{r.label}</dt>
              <dd className="mt-1 text-[1rem] leading-relaxed text-ink/90 sm:mt-0">
                <RichText text={r.text} />
              </dd>
            </div>
          ))}
        </RevealItem>
      </Reveal>
    </section>
  );
}
