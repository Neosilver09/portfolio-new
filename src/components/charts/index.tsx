"use client";

import dynamic from "next/dynamic";
import type { ChartId, DiagramId, Locale } from "@/content/types";

// One chunk per chart: a page loads only the charts it shows (server rendered
// as usual, so the figure is in the HTML and there is no layout shift).
const TireLoadChart = dynamic(() => import("./TireLoadChart").then((m) => m.TireLoadChart));
const DetectionCurveChart = dynamic(() => import("./DetectionCurveChart").then((m) => m.DetectionCurveChart));
const BeforeAfterChart = dynamic(() => import("./BeforeAfterChart").then((m) => m.BeforeAfterChart));
const DoeChart = dynamic(() => import("./DoeChart").then((m) => m.DoeChart));
const FlowDiagram = dynamic(() => import("./FlowDiagram").then((m) => m.FlowDiagram));

/** Figure body of a chart (the page renders the caption). Usable from Server Components. */
export function Chart({ id, lang }: { id: ChartId; lang: Locale }) {
  switch (id) {
    case "es-tire-load":
      return <TireLoadChart lang={lang} />;
    case "ae-detection-curve":
      return <DetectionCurveChart lang={lang} />;
    case "af-before-after":
      return <BeforeAfterChart lang={lang} />;
    case "gc-doe":
      return <DoeChart lang={lang} />;
    default:
      return null;
  }
}

/** Figure body of a diagram (the page renders the caption). Usable from Server Components. */
export function Diagram({ id, lang }: { id: DiagramId; lang: Locale }) {
  return <FlowDiagram id={id} lang={lang} />;
}
