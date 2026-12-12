import type { CSSProperties } from "react";
import type { Dictionary, Project } from "@/content/types";
import { AiOrb } from "@/components/motion/AiOrb";
import { InView } from "@/components/motion/InView";
import { StreamText } from "@/components/motion/StreamText";
import { ThinkingHeader } from "@/components/motion/ThinkingHeader";
import { RichText } from "@/components/ui/RichText";

/**
 * The abstract streams in like an LLM answer after a short "Summarizing…",
 * then Problem / What I built / Result (/ Outlook) land one by one in a "plan overview"
 * card whose boxes tick. Full text in the server HTML; final state without
 * JavaScript and under reduced motion.
 */
export function Abstract({ project, ui }: { project: Project; ui: Dictionary["ui"] }) {
  const rows = [
    { label: ui.problem, text: project.summary.problem },
    { label: ui.built, text: project.summary.built },
    { label: ui.result, text: project.summary.result },
    ...(project.summary.outlook ? [{ label: ui.outlook, text: project.summary.outlook }] : []),
  ];
  return (
    <section aria-labelledby="abstract-title" className="mx-auto w-full max-w-[42rem] py-12 sm:py-16">
      <ThinkingHeader status={ui.summarizing}>
        <h2 id="abstract-title" className="label-mono text-muted">
          {ui.abstract}
        </h2>
      </ThinkingHeader>
      <p className="mt-4 font-serif text-[1.3125rem] leading-[1.6] tracking-[-0.005em] text-ink sm:text-[1.4375rem]">
        <StreamText text={project.abstract} delay={450} step={32} total={1000} />
      </p>

      <InView
        as="div"
        data-plan=""
        className="mt-10 overflow-hidden rounded-card border border-line bg-surface/90 shadow-[0_1px_2px_rgb(16_24_40/0.04),0_16px_40px_-28px_rgb(16_24_40/0.35)]"
      >
        <div className="flex items-center gap-2.5 border-b border-line px-5 py-3">
          <AiOrb calm size={14} />
          <p className="label-mono text-ink">{ui.overview}</p>
        </div>
        <dl className="divide-y divide-line">
          {rows.map((r, i) => (
            <div
              key={r.label}
              className="plan-item px-5 py-4 sm:grid sm:grid-cols-[10rem_1fr] sm:gap-4"
              style={{ "--i": i } as CSSProperties}
            >
              <dt className="label-mono flex items-center gap-2.5 self-start pt-[0.2rem] text-ink">
                <span aria-hidden="true" className="plan-box">
                  <svg viewBox="0 0 12 12" className="plan-check">
                    <path d="M2.4 6.3 5 8.8 9.7 3.4" pathLength={1} />
                  </svg>
                </span>
                {r.label}
              </dt>
              <dd className="mt-2 pl-[1.625rem] text-[1rem] leading-relaxed text-ink/90 sm:mt-0 sm:pl-0">
                <RichText text={r.text} />
              </dd>
            </div>
          ))}
        </dl>
        <div className="flex justify-end border-t border-line bg-paper/50 px-5 py-3">
          <a
            href="#part-01"
            className="inline-flex h-11 items-center gap-2 rounded-pill bg-ink px-4 text-sm font-medium text-paper transition-transform duration-300 ease-soft hover:-translate-y-0.5"
          >
            {ui.readDetails}
            <span aria-hidden="true">↓</span>
          </a>
        </div>
      </InView>
    </section>
  );
}
