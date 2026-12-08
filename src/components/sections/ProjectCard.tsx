import Link from "next/link";
import type { Dictionary, Locale, Project } from "@/content/types";
import { StatusRun } from "@/components/motion/StatusPill";
import { RichText } from "@/components/ui/RichText";
import { VisualView } from "./VisualView";

export function ProjectCard({ project, lang, dict }: { project: Project; lang: Locale; dict: Dictionary }) {
  const large = project.size === "large";
  const href = `/${lang}/work/${project.slug}`;
  const titleId = `card-${project.slug}`;

  return (
    <article
      aria-labelledby={titleId}
      className={`card group relative flex h-full flex-col overflow-hidden rounded-card transition-[transform,box-shadow,border-color] duration-500 ease-soft hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_0_0_1px_rgb(255_255_255),0_24px_48px_-28px_rgb(16_24_40/0.3)] focus-within:border-line-strong ${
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
        <p className="label-mono text-muted">{project.kicker}</p>
        <h3
          id={titleId}
          className={`mt-3 font-serif leading-[1.15] tracking-[-0.015em] text-ink ${large ? "text-[1.75rem] sm:text-[2rem]" : "text-[1.5rem]"}`}
        >
          <Link href={href} className="after:absolute after:inset-0 after:z-0 after:content-[''] focus-visible:outline-none">
            {project.title}
          </Link>
        </h3>
        <p className="mt-3 text-[0.9875rem] leading-relaxed text-muted">
          <RichText text={project.tagline} />
        </p>

        <dl className="mt-6 grid grid-cols-2 gap-4">
          {project.cardMetrics.map((m) => (
            <div key={m.label} className="flex flex-col-reverse justify-end border-t border-line pt-3">
              <dt className="mt-1 text-sm leading-snug text-muted">{m.label}</dt>
              <dd className={`whitespace-nowrap font-mono font-medium tracking-tight text-ink ${m.value.length > 8 ? "text-base" : "text-xl"}`}>{m.value}</dd>
            </div>
          ))}
        </dl>

        {/* A mini agent run: two working steps, then the result (plays once in view). */}
        <StatusRun steps={project.steps} className="mt-6" />

        <p className="mt-auto pt-6">
          <span className="inline-flex items-center gap-1.5 text-[0.9375rem] font-medium text-ink">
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
