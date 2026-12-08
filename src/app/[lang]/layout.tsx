import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { fontVariables, noJsCss } from "../fonts";
import { Aurora } from "@/components/layout/Aurora";
import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { getDictionary, hasLocale, locales } from "@/content";
import { SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: "#f7f6f2",
  colorScheme: "light",
  // Edge to edge on notched phones; the nav, footer and body pad by the safe areas.
  viewportFit: "cover",
};

const HOME_IMAGE = { url: "/media/engineering-studio/hero-poster.jpg", width: 1600, height: 634 };

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = getDictionary(lang);
  return {
    metadataBase: new URL(SITE_URL),
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: {
      canonical: `/${lang}`,
      languages: { en: "/en", fr: "/fr", "x-default": "/en" },
    },
    openGraph: {
      type: "website",
      siteName: "Anishan Sebanathan",
      title: dict.meta.title,
      description: dict.meta.description,
      url: `/${lang}`,
      locale: lang === "fr" ? "fr_FR" : "en_US",
      alternateLocale: lang === "fr" ? "en_US" : "fr_FR",
      images: [{ ...HOME_IMAGE, alt: "Engineering Studio" }],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
      images: [{ ...HOME_IMAGE, alt: "Engineering Studio" }],
    },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <html lang={lang} data-scroll-behavior="smooth" className={fontVariables}>
      <head>
        <noscript>
          <style>{noJsCss}</style>
        </noscript>
      </head>
      <body className="min-h-dvh bg-paper text-ink">
        <a
          href="#main"
          className="sr-only-focusable fixed top-3 left-3 z-[60] rounded-pill bg-ink px-4 py-2 text-sm text-paper"
        >
          {dict.ui.skipToContent}
        </a>
        <Aurora />
        <Nav lang={lang} nav={dict.nav} label={dict.ui.mainNav} />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer lang={lang} dict={dict} />
      </body>
    </html>
  );
}
