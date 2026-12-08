import Link from "next/link";
import type { Dictionary, Locale, Project } from "@/content/types";
import { Reveal } from "@/components/motion/Reveal";
import { RichText } from "@/components/ui/RichText";
import { projectHueClass } from "@/lib/projectColors";

export function NextProject({ project, lang, ui }: { project: Project; lang: Locale; ui: Dictionary["ui"] }) {
  return (
    <Reveal self className="mx-auto w-full max-w-[60rem] pt-8">
      <Link
        href={`/${lang}/work/${project.slug}`}
        className={`${projectHueClass(project.slug)} rim-hue group glass glass-rim flex flex-col gap-3 rounded-card p-6 transition-transform duration-500 ease-soft hover:-translate-y-1 sm:flex-row sm:items-center sm:justify-between sm:p-8`}
      >
        <span>
          <span className="label-mono inline-flex items-center gap-2 text-hue-ink">
            <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-hue" />
            {ui.nextProject}
          </span>
          <span className="mt-2 block font-serif text-[1.625rem] leading-tight tracking-[-0.015em] text-ink sm:text-[2rem]">
            {project.title}
          </span>
          <span className="mt-2 block max-w-[52ch] text-[0.9375rem] leading-relaxed text-muted">
            <RichText text={project.tagline} />
          </span>
        </span>
        <span
          aria-hidden="true"
          className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-hue-ink text-xl text-white transition-transform duration-300 ease-soft group-hover:translate-x-1"
        >
          →
        </span>
      </Link>
    </Reveal>
  );
}
