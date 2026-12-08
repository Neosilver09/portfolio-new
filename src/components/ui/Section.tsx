import type { ReactNode } from "react";
import { Reveal, RevealItem } from "@/components/motion/Reveal";
import { Eyebrow } from "./Eyebrow";
import { RichText } from "./RichText";

/** Page section with the shared container, eyebrow, serif title and intro. */
export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  className = "",
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  children: ReactNode;
  className?: string;
}) {
  const headingId = id ? `${id}-title` : undefined;
  return (
    <section id={id} aria-labelledby={headingId} className={`mx-auto w-full max-w-[1120px] px-5 py-20 sm:px-8 sm:py-28 ${className}`}>
      <Reveal as="header" className="mb-10 max-w-[44rem] sm:mb-14">
        {eyebrow && (
          <RevealItem>
            <Eyebrow>{eyebrow}</Eyebrow>
          </RevealItem>
        )}
        <RevealItem>
          <h2 id={headingId} className="mt-3 font-serif text-[2rem] leading-[1.1] tracking-[-0.02em] text-ink sm:text-[2.75rem]">
            {title}
          </h2>
        </RevealItem>
        {intro && (
          <RevealItem>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              <RichText text={intro} />
            </p>
          </RevealItem>
        )}
      </Reveal>
      {children}
    </section>
  );
}
