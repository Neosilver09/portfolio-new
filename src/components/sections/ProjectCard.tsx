import Link from "next/link";
import type { Dictionary, Locale, Project } from "@/content/types";
import { StatusRun } from "@/components/motion/StatusPill";
import { KickerLogo } from "@/components/ui/OrgLogo";
import { RichText } from "@/components/ui/RichText";
import { projectHueClass } from "@/lib/projectColors";
import { VisualView } from "./VisualView";

export function ProjectCard({ project, lang, dict }: { project: Project; lang: Locale; dict: Dictionary }) {
  const large = project.size === "large";
  const href = `/${lang}/work/${project.slug}`;
  const titleId = `card-${project.slug}`;

  return (
    <article
      aria-labelledby={titleId}
      className={`${projectHueClass(project.slug)} card rim-hue group relative flex h-full flex-col overflow-hidden rounded-card transition-[transform,box-shadow] duration-500 ease-soft hover:-translate-y-1 hover:shadow-[0_24px_48px_-26px_color-mix(in_srgb,var(--hue)_40%,transparent)] ${
        large ? "lg:grid lg:grid-cols-[1.25fr_1fr]" : ""
      }`}
    >
      <div
        className={`relative overflow-hidden border-line bg-paper/60 ${
          large ? "border-b lg:order-2 lg:flex lg:items-center lg:border-b-0 lg:border-l" : "border-b"
        }`}
      >
        <div className="w-full">
          <VisualView
            visual={project.cover}
            lang={lang}
            ui={dict.ui}
            sizes={large ? "(min-width: 1024px) 620px, 100vw" : "(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"}
          />
        </div>
      </div>

      <div className={`relative flex flex-1 flex-col p-6 ${large ? "sm:p-8 lg:order-1" : ""}`}>
        <span aria-hidden="true" className={`absolute top-0 h-[3px] w-14 rounded-b-full bg-hue ${large ? "left-6 sm:left-8" : "left-6"}`} />
        <KickerLogo slug={project.slug} className="mb-3" />
        <p className="label-mono text-hue-ink">{project.kicker}</p>
        <h3
          id={titleId}
          className={`mt-3 font-serif leading-[1.15] tracking-[-0.015em] text-ink ${large ? "text-[1.75rem] sm:text-[2rem]" : "text-[1.5rem]"}`}
        >
          <Link href={href} className="after:absolute after:inset-0 after:z-0 after:content-[''] focus-visible:outline-none">
            {project.title}
          </Link>
        </h3>
        {project.subtitle && <p className="mt-1.5 font-medium leading-snug text-ink/80">{project.subtitle}</p>}
        <p className="mt-3 text-[0.9875rem] leading-relaxed text-muted">
          <RichText text={project.tagline} />
        </p>

        {project.cardMetrics.length > 0 && (
          <dl className={`mt-6 grid gap-4 ${project.cardMetrics.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}>
            {project.cardMetrics.map((m) => (
              <div key={m.label} className="flex flex-col-reverse justify-end border-t border-line pt-3">
                <dt className="mt-1 text-sm leading-snug text-muted">{m.label}</dt>
                <dd className={`whitespace-nowrap font-mono font-medium tracking-tight text-hue-ink ${m.value.length > 8 ? "text-base" : "text-xl"}`}>{m.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {/* A mini agent run: two working steps, then the result (plays once in view). */}
        <StatusRun steps={project.steps} className="mt-6" />

        <p className="mt-auto pt-6">
          <span className="inline-flex items-center gap-1.5 text-[0.9375rem] font-medium text-hue-ink">
            {dict.work.readMore}
            <span aria-hidden="true" className="transition-transform duration-300 ease-soft group-hover:translate-x-1">
              →
            </span>
          </span>
        </p>
      </div>
    </article>
  );
}
