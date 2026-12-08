"use client";

import dynamic from "next/dynamic";
import type { DemoId, Locale } from "@/content/types";

// One chunk per demo: a case page loads only its own demo.
const DesignLoop = dynamic(() => import("./DesignLoop").then((m) => m.DesignLoop));
const CatchWrongRule = dynamic(() => import("./CatchWrongRule").then((m) => m.CatchWrongRule));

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
