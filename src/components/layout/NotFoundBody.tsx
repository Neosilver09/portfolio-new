import Link from "next/link";
import { en } from "@/content/en";
import { fr } from "@/content/fr";

/** Bilingual 404 body (a not-found page cannot read the route params). */
export function NotFoundBody() {
  return (
    <div className="mx-auto flex min-h-[70dvh] w-full max-w-[1120px] flex-col justify-center px-5 pt-28 sm:px-8">
      <p className="label-mono text-accent-ink">404</p>
      <div className="mt-6 grid gap-10 md:grid-cols-2">
        <div lang="en">
          <h1 className="font-serif text-[2.5rem] leading-tight tracking-[-0.025em] text-ink">{en.ui.notFoundTitle}</h1>
          <p className="mt-3 text-lg text-muted">{en.ui.notFoundText}</p>
          <Link href="/en" className="mt-6 inline-flex h-11 items-center rounded-pill bg-ink px-5 font-medium text-paper">
            {en.ui.home}
          </Link>
        </div>
        <div lang="fr">
          <p className="font-serif text-[2.5rem] leading-tight tracking-[-0.025em] text-ink">{fr.ui.notFoundTitle}</p>
          <p className="mt-3 text-lg text-muted">{fr.ui.notFoundText}</p>
          <Link
            href="/fr"
            className="mt-6 inline-flex h-11 items-center rounded-pill border border-line-strong bg-surface/80 px-5 font-medium text-ink"
          >
            {fr.ui.home}
          </Link>
        </div>
      </div>
    </div>
  );
}
