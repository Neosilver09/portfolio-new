import type { ChartId, DiagramId, Locale } from "@/content/types";
import { TireLoadChart } from "./TireLoadChart";
import { DetectionCurveChart } from "./DetectionCurveChart";
import { BeforeAfterChart } from "./BeforeAfterChart";
import { DoeChart } from "./DoeChart";
import { FlowDiagram } from "./FlowDiagram";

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
