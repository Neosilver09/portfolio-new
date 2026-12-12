import Link from "next/link";
import type { Dictionary, Locale, Project } from "@/content/types";
import { Chip } from "@/components/ui/Chip";
import { KickerLogo } from "@/components/ui/OrgLogo";

export function CaseHeader({ project, lang, ui }: { project: Project; lang: Locale; ui: Dictionary["ui"] }) {
  const { meta } = project;
  return (
    <header className="mx-auto w-full max-w-[52rem] pt-28 sm:pt-36">
      <div>
        <Link
          href={`/${lang}#work`}
          className="-ml-2 inline-flex min-h-11 items-center gap-1.5 rounded-pill px-2 text-sm text-muted transition-colors hover:text-ink"
        >
          <span aria-hidden="true">←</span> {ui.backToWork}
        </Link>
      </div>
      <p className="label-mono mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-hue-ink">
        <span aria-hidden="true" className="inline-block h-[3px] w-8 rounded-full bg-hue" />
        <KickerLogo slug={project.slug} />
        <span>{project.kicker}</span>
      </p>
      <div>
        <h1 className="mt-4 font-serif text-[2.375rem] leading-[1.06] tracking-[-0.025em] text-ink sm:text-[3.25rem] lg:text-[3.75rem]">
          {project.title}
        </h1>
        {project.subtitle && (
          <p className="mt-4 max-w-[40rem] text-xl leading-snug text-muted sm:text-[1.375rem]">{project.subtitle}</p>
        )}
      </div>
      <dl className="mt-10 grid gap-x-8 gap-y-5 border-y border-line py-6 sm:grid-cols-2">
        <div>
          <dt className="label-mono text-muted">{ui.role}</dt>
          <dd className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink">{meta.role}</dd>
        </div>
        <div>
          <dt className="label-mono text-muted">{ui.period}</dt>
          <dd className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink">{meta.period}</dd>
        </div>
        {meta.team && (
          <div>
            <dt className="label-mono text-muted">{ui.team}</dt>
            <dd className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink">{meta.team}</dd>
          </div>
        )}
        <div className={meta.team ? "" : "sm:col-span-2"}>
          <dt className="label-mono text-muted">{ui.stack}</dt>
          <dd className="mt-2">
            <ul className="flex flex-wrap gap-1.5">
              {meta.stack.map((s) => (
                <li key={s}>
                  <Chip mono>{s}</Chip>
                </li>
              ))}
            </ul>
          </dd>
        </div>
      </dl>
    </header>
  );
}
