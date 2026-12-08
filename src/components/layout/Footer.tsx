import Link from "next/link";
import type { Dictionary, Locale } from "@/content/types";

/** Year is computed when the page is prerendered (build time), not in the browser. */
export function Footer({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const year = new Date().getFullYear();
  return (
    <footer className="mx-auto mt-24 w-full max-w-[1120px] px-5 pb-10 sm:px-8">
      <div className="flex flex-col gap-4 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {dict.footer.line}
        </p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          <li>
            <Link href={`/${lang}#work`} className="hover:text-ink">
              {dict.nav.work}
            </Link>
          </li>
          <li>
            <a href={`mailto:${dict.contact.email}`} className="hover:text-ink">
              {dict.ui.email}
            </a>
          </li>
          <li>
            <a href={dict.contact.linkedin} className="hover:text-ink" rel="me noopener">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={dict.contact.github} className="hover:text-ink" rel="me noopener">
              GitHub
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
