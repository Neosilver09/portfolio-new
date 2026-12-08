import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, getProject, hasLocale, locales, projectSlugs } from "@/content";
import { media } from "@/content/media";
import { Abstract } from "@/components/case/Abstract";
import { CaseHeader } from "@/components/case/CaseHeader";
import { FigureFrame } from "@/components/case/FigureFrame";
import { NextProject } from "@/components/case/NextProject";
import { PartSection } from "@/components/case/PartSection";
import { Gallery } from "@/components/media/Gallery";
import { MediaView } from "@/components/media/MediaView";
import { Reveal, RevealItem } from "@/components/motion/Reveal";
import { MetricCard } from "@/components/ui/MetricCard";
import { numberFigures } from "@/lib/figures";
import { projectHueClass } from "@/lib/projectColors";
import { SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => projectSlugs.map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/work/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};
  const project = getProject(lang, slug);
  if (!project) return {};
  const path = `/${lang}/work/${slug}`;
  const image = project.heroMedia ? media[project.heroMedia.id] : undefined;
  const ogImage = image ? (image.kind === "video" ? image.poster : image.src) : undefined;
  return {
    metadataBase: new URL(SITE_URL),
    title: project.seo.title,
    description: project.seo.description,
    alternates: {
      canonical: path,
      languages: { en: `/en/work/${slug}`, fr: `/fr/work/${slug}`, "x-default": `/en/work/${slug}` },
    },
    openGraph: {
      type: "article",
      siteName: "Anishan Sebanathan",
      title: project.seo.title,
      description: project.seo.description,
      url: path,
      locale: lang === "fr" ? "fr_FR" : "en_US",
      ...(ogImage ? { images: [{ url: ogImage }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: project.seo.title,
      description: project.seo.description,
      ...(ogImage ? { images: [{ url: ogImage }] } : {}),
    },
  };
}

export default async function CasePage({ params }: PageProps<"/[lang]/work/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const project = getProject(lang, slug);
  if (!project) notFound();
  const dict = getDictionary(lang);
  const { ui } = dict;
  const numbers = numberFigures(project);

  const i = dict.projects.findIndex((p) => p.slug === project.slug);
  const next = dict.projects[(i + 1) % dict.projects.length];

  return (
    <article className={`${projectHueClass(project.slug)} mx-auto w-full max-w-[1120px] px-5 sm:px-8`}>
      <CaseHeader project={project} lang={lang} ui={ui} />
      <Abstract project={project} ui={ui} />

      <section aria-labelledby="key-numbers" className="mx-auto w-full max-w-[60rem] pb-12 sm:pb-16">
        <h2 id="key-numbers" className="label-mono mx-auto mb-5 max-w-[42rem] text-muted">
          {ui.keyNumbers}
        </h2>
        <Reveal
          as="ul"
          className={`grid grid-cols-1 gap-4 sm:grid-cols-2 ${project.keyMetrics.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}
        >
          {project.keyMetrics.map((m) => (
            <RevealItem as="li" key={m.label}>
              <MetricCard metric={m} sourceLabel={ui.source} size="md" />
            </RevealItem>
          ))}
        </Reveal>
      </section>

      {project.heroMedia && numbers.hero && (
        <FigureFrame
          n={numbers.hero}
          figureLabel={ui.figure}
          caption={project.heroMedia.caption ?? media[project.heroMedia.id].caption[lang]}
          className="mx-auto w-full max-w-[60rem] pb-4"
        >
          <MediaView id={project.heroMedia.id} lang={lang} ui={ui} sizes="(min-width: 1024px) 960px, 100vw" quality={85} eager />
        </FigureFrame>
      )}

      {/* The first link (e.g. a live demo) right under the main video, so it is seen next to what it shows. */}
      {project.heroMedia && project.links[0] && (
        <div className="mx-auto w-full max-w-[60rem] pb-8">
          <a
            href={project.links[0].href}
            rel="noopener"
            className="inline-flex h-11 items-center gap-2 rounded-pill bg-ink px-5 text-[0.9375rem] font-medium text-paper shadow-[0_8px_24px_-12px_rgb(26_26_26/0.6)] transition-transform duration-300 ease-soft hover:-translate-y-0.5"
          >
            {project.links[0].label} <span aria-hidden="true">↗</span>
          </a>
        </div>
      )}

      {project.parts.map((part, p) => (
        <PartSection key={part.title} part={part} index={p} numbers={numbers.parts[p]} lang={lang} ui={ui} />
      ))}

      {project.gallery && project.gallery.length > 0 && (
        <section aria-labelledby="gallery-title" className="mx-auto w-full max-w-[60rem] py-12 sm:py-16">
          <h2 id="gallery-title" className="mb-6 border-t border-line pt-6 font-serif text-[1.875rem] tracking-[-0.02em] text-ink">
            {ui.gallery}
          </h2>
          <Gallery
            lang={lang}
            figureLabel={ui.figure}
            closeLabel={ui.close}
            previousLabel={ui.previous}
            nextLabel={ui.next}
            items={project.gallery.map((ref, g) => ({
              id: ref.id,
              caption: ref.caption ?? media[ref.id].caption[lang],
              n: numbers.gallery[g],
            }))}
          />
        </section>
      )}

      {project.links.length > 0 && (
        <section aria-labelledby="links-title" className="mx-auto w-full max-w-[42rem] py-10">
          <h2 id="links-title" className="label-mono text-muted">
            {ui.links}
          </h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {project.links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  rel="noopener"
                  className="inline-flex h-11 items-center gap-2 rounded-pill border border-line-strong bg-surface/80 px-5 text-[0.9375rem] font-medium text-ink hover:bg-surface"
                >
                  {l.label} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <NextProject project={next} lang={lang} ui={ui} />
    </article>
  );
}
