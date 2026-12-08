import type { Dictionary } from "@/content/types";
import { Reveal, RevealItem } from "@/components/motion/Reveal";
import { RichText } from "@/components/ui/RichText";
import { Section } from "@/components/ui/Section";

export function Experience({ dict }: { dict: Dictionary }) {
  const e = dict.experience;
  return (
    <Section id="experience" eyebrow={e.eyebrow} title={e.title}>
      <ol className="relative">
        <span aria-hidden="true" className="absolute top-2 bottom-2 left-[5px] w-px bg-gradient-to-b from-line-strong via-line-strong to-transparent md:left-[calc(11rem+5px)]" />
        {e.jobs.map((job) => (
          <li key={job.org + job.role} className={`relative pb-12 pl-8 last:pb-0 md:grid md:grid-cols-[11rem_1fr] md:gap-0 md:pl-0`}>
            <span
              aria-hidden="true"
              className="absolute top-[0.45rem] left-0 size-[11px] rounded-full border-2 border-paper bg-ink shadow-[0_0_0_1px_var(--color-line-strong)] md:left-[11rem]"
            />
            <p className="font-mono text-xs leading-6 tracking-wide text-muted md:pt-0.5 md:pr-8 md:text-right">
              {job.period}
              <span className="block text-muted">{job.place}</span>
            </p>
            <Reveal className="mt-1 md:mt-0 md:pl-10" amount={0.2}>
              <RevealItem>
                <h3 className="font-serif text-[1.5rem] leading-tight tracking-[-0.015em] text-ink">{job.role}</h3>
                <p className="mt-1 text-[0.9375rem] font-medium text-muted">{job.org}</p>
              </RevealItem>
              <RevealItem as="ul" className="mt-4 max-w-[68ch] space-y-2">
                {job.bullets.map((b) => (
                  <li key={b} className="relative pl-5 text-[0.9875rem] leading-relaxed text-ink/85">
                    <span aria-hidden="true" className="absolute top-[0.7em] left-0 h-px w-2.5 bg-line-strong" />
                    <RichText text={b} />
                  </li>
                ))}
              </RevealItem>
              {job.metrics && job.metrics.length > 0 && (
                <RevealItem as="dl" className="mt-5 flex flex-wrap gap-2">
                  {job.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="flex flex-row-reverse items-baseline gap-2 rounded-pill border border-line bg-surface/80 px-3 py-1.5"
                    >
                      <dt className="text-xs text-muted">{m.label}</dt>
                      <dd className="font-mono text-sm font-medium text-ink">{m.value}</dd>
                    </div>
                  ))}
                </RevealItem>
              )}
            </Reveal>
          </li>
        ))}
      </ol>

      <div className="mt-20">
        <h3 className="font-serif text-2xl tracking-[-0.015em] text-ink">{e.educationTitle}</h3>
        <Reveal as="ul" className="mt-6 grid gap-4 md:grid-cols-2">
          {e.education.map((s) => (
            <RevealItem as="li" key={s.name} className="card rounded-card p-6">
              <p className="font-mono text-xs tracking-wide text-muted">{s.period}</p>
              <p className="mt-2 font-serif text-xl leading-snug tracking-[-0.01em] text-ink">{s.name}</p>
              <p className="mt-1 text-[0.9375rem] font-medium text-ink">{s.degree}</p>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">
                <RichText text={s.detail} />
              </p>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}
