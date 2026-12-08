import type { Dictionary } from "@/content/types";
import { Reveal, RevealItem } from "@/components/motion/Reveal";
import { StreamText } from "@/components/motion/StreamText";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { RichText } from "@/components/ui/RichText";
import { ContactPrompt } from "./ContactPrompt";
import { CopyEmail } from "./CopyEmail";

export function Contact({ dict }: { dict: Dictionary }) {
  const c = dict.contact;
  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto w-full max-w-[1120px] px-5 py-20 sm:px-8 sm:py-28">
      <Reveal className="glass glass-rim relative overflow-hidden rounded-[2rem] px-6 py-14 sm:px-14 sm:py-20" amount={0.25}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full opacity-60"
          style={{ background: "radial-gradient(closest-side, rgb(124 92 255 / 0.18), transparent)" }}
        />
        <RevealItem>
          <Eyebrow>{c.eyebrow}</Eyebrow>
        </RevealItem>
        <h2 id="contact-title" className="mt-4 font-serif text-[2.75rem] leading-[1.02] tracking-[-0.03em] text-ink sm:text-[4.5rem]">
          <StreamText text={c.title} delay={160} step={70} total={420} />
        </h2>
        <RevealItem as="p" className="mt-5 max-w-[38rem] text-lg leading-relaxed text-muted">
          <RichText text={c.text} />
        </RevealItem>
        <RevealItem className="mt-8">
          <ContactPrompt email={c.email} placeholder={c.write} label={c.writeLabel} suggestions={c.suggestions} />
        </RevealItem>
        <RevealItem className="mt-6 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
          <a
            href={`mailto:${c.email}`}
            className="font-mono text-[0.9375rem] break-all text-accent-ink underline decoration-accent/30 underline-offset-4 hover:decoration-accent sm:text-lg"
          >
            {c.email}
          </a>
          <CopyEmail email={c.email} copy={c.copy} copied={c.copied} />
        </RevealItem>
        <RevealItem as="ul" className="mt-8 flex flex-wrap gap-3">
          <li>
            <a
              href={c.linkedin}
              rel="me noopener"
              className="inline-flex h-11 items-center gap-2 rounded-pill bg-ink px-5 text-[0.9375rem] font-medium text-paper transition-transform duration-300 ease-soft hover:-translate-y-0.5"
            >
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a
              href={c.github}
              rel="me noopener"
              className="inline-flex h-11 items-center gap-2 rounded-pill border border-line-strong bg-surface/80 px-5 text-[0.9375rem] font-medium text-ink transition-colors hover:bg-surface"
            >
              GitHub <span aria-hidden="true">↗</span>
            </a>
          </li>
        </RevealItem>
      </Reveal>
    </section>
  );
}
