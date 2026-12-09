import type { Dictionary } from "@/content/types";
import { Reveal, RevealItem } from "@/components/motion/Reveal";
import { RichText } from "@/components/ui/RichText";
import { OrgLogo } from "@/components/ui/OrgLogo";
import { Section } from "@/components/ui/Section";
import { jobLogo, schoolLogo, type LogoId } from "@/lib/logos";
import { hueClass, jobHue, jobMetricHues } from "@/lib/projectColors";

/** Display height (px) of each employer logo above the role: set so the marks look the same weight. */
const jobLogoHeight: Partial<Record<LogoId, number>> = { "gt-asdl": 36, "air-france": 15, airbus: 15 };

export function Experience({ dict }: { dict: Dictionary }) {
  const e = dict.experience;
  return (
    <Section id="experience" eyebrow={e.eyebrow} title={e.title}>
      <ol className="relative">
        <span aria-hidden="true" className="absolute top-2 bottom-2 left-[5px] w-px bg-gradient-to-b from-line-strong via-line-strong to-transparent md:left-[calc(11rem+5px)]" />
        {e.jobs.map((job) => (
          <li key={job.org + job.role} className={`${hueClass[jobHue(job.org)]} relative pb-12 pl-8 last:pb-0 md:grid md:grid-cols-[11rem_1fr] md:gap-0 md:pl-0`}>
            <span
              aria-hidden="true"
              className="absolute top-[0.45rem] left-0 size-[11px] rounded-full border-2 border-paper bg-hue shadow-[0_0_0_3px_color-mix(in_srgb,var(--hue)_18%,transparent)] md:left-[11rem]"
            />
            <p className="font-mono text-xs leading-6 tracking-wide text-muted md:pt-0.5 md:pr-8 md:text-right">
              {job.period}
              <span className="block text-muted">{job.place}</span>
            </p>
            <Reveal className="mt-1 md:mt-0 md:pl-10" amount={0.2}>
              <RevealItem>
                {(() => {
                  const id = jobLogo(job.org);
                  return id ? <OrgLogo id={id} height={jobLogoHeight[id] ?? 20} className="mt-4 mb-4 md:mt-0" /> : null;
                })()}
                <h3 className="font-serif text-[1.5rem] leading-tight tracking-[-0.015em] text-ink">{job.role}</h3>
                <p className="mt-1 text-[0.9375rem] font-medium text-ink">{job.org}</p>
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
                  {job.metrics.map((m, k) => (
                    <div
                      key={m.label}
                      className={`${hueClass[jobMetricHues(job.org)[k] ?? jobHue(job.org)]} flex flex-row-reverse items-baseline gap-2 rounded-pill border border-hue/15 bg-hue-soft/45 px-3 py-1.5`}
                    >
                      <dt className="text-xs text-ink/75">{m.label}</dt>
                      <dd className="font-mono text-sm font-medium text-hue-ink">{m.value}</dd>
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
              <div className="flex items-start gap-4">
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-xs tracking-wide text-muted">{s.period}</p>
                  <p className="mt-2 font-serif text-xl leading-snug tracking-[-0.01em] text-ink">{s.name}</p>
                </div>
                {(() => {
                  const id = schoolLogo(s.name);
                  return id ? (
                    <span className="flex h-12 w-16 shrink-0 items-center justify-center rounded-xl border border-line bg-white shadow-[0_1px_2px_rgb(0_0_0/0.04)]">
                      <OrgLogo id={id} height={id === "n7" ? 20 : 28} />
                    </span>
                  ) : null;
                })()}
              </div>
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
