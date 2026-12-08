import type { Dictionary, Locale } from "@/content/types";
import { Reveal, RevealItem } from "@/components/motion/Reveal";
import { RichText } from "@/components/ui/RichText";
import { Section } from "@/components/ui/Section";
import { ProjectCard } from "./ProjectCard";

export function Work({ dict, lang }: { dict: Dictionary; lang: Locale }) {
  return (
    <Section id="work" eyebrow={dict.work.eyebrow} title={dict.work.title} intro={dict.work.intro}>
      <Reveal as="ul" className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3" stagger={0.1} amount={0.05}>
        {dict.projects.map((p) => (
          <RevealItem
            as="li"
            key={p.slug}
            className={p.size === "large" ? "md:col-span-2 lg:col-span-3" : ""}
          >
            <ProjectCard project={p} lang={lang} dict={dict} />
          </RevealItem>
        ))}
      </Reveal>

      <Reveal className="mt-16 border-t border-line pt-10" amount={0.2}>
        <RevealItem>
          <h3 className="font-serif text-2xl tracking-[-0.015em] text-ink">{dict.also.title}</h3>
        </RevealItem>
        <ul className="mt-6 grid gap-6 md:grid-cols-2">
          {dict.also.items.map((it) => (
            <RevealItem as="li" key={it.title} className="max-w-[34rem]">
              <p className="font-medium text-ink">
                {it.href ? (
                  <a href={it.href} className="underline decoration-line-strong underline-offset-4 hover:decoration-accent">
                    {it.title}
                  </a>
                ) : (
                  it.title
                )}
              </p>
              <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted">
                <RichText text={it.text} />
              </p>
            </RevealItem>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
