import type { DemoId, Locale } from "@/content/types";
import { DesignLoop } from "./DesignLoop";
import { CatchWrongRule } from "./CatchWrongRule";

/** Interactive demo body (the page renders the caption). Usable from Server Components. */
export function Demo({ id, lang }: { id: DemoId; lang: Locale }) {
  switch (id) {
    case "design-loop":
      return <DesignLoop lang={lang} />;
    case "catch-wrong-rule":
      return <CatchWrongRule lang={lang} />;
    default:
      return null;
  }
}
