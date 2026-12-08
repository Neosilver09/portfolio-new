import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/content";
import { AppWindow } from "@/components/media/AppWindow";
import { MediaView } from "@/components/media/MediaView";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { ProofStrip } from "@/components/sections/ProofStrip";
import { Skills } from "@/components/sections/Skills";
import { Work } from "@/components/sections/Work";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <Hero lang={lang} hero={dict.hero}>
        <AppWindow title="Engineering Studio">
          <MediaView id={dict.hero.media.id} lang={lang} ui={dict.ui} sizes="(min-width: 1120px) 1056px, 100vw" eager />
        </AppWindow>
      </Hero>
      <ProofStrip dict={dict} />
      <Work dict={dict} lang={lang} />
      <Experience dict={dict} />
      <Skills dict={dict} />
      <About dict={dict} />
      <Contact dict={dict} />
    </>
  );
}
