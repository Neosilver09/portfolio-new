import { Fragment, type CSSProperties, type ReactNode } from "react";
import { parseRich } from "@/components/ui/RichText";
import { InView } from "./InView";

/**
 * Text that streams in word by word, like an LLM answer, once when it enters
 * the viewport. Each word fades in (with a short blur from md up); a `**x**`
 * highlight draws its marker left to right just after its first word.
 *
 * The words are plain inline spans of the full text, in the server HTML: no
 * layout shift, read once and normally by screen readers. The hidden start
 * state is CSS (`[data-stream]` in globals.css) and is cancelled without
 * JavaScript (noscript style) and under reduced motion.
 */
export function StreamText({
  text,
  delay = 0,
  step = 45,
  total = 900,
  as = "span",
  className,
}: {
  /** Content string, `**x**` / `[[x]]` markup allowed. */
  text: string;
  /** Wait before the first word (ms). */
  delay?: number;
  /** Max time between two words (ms). */
  step?: number;
  /** Max time from first to last word (ms); long texts stream faster. */
  total?: number;
  as?: "span" | "p" | "div";
  className?: string;
}) {
  const segments = parseRich(text);
  const wordCount = segments.reduce((n, s) => n + s.text.split(/[ \n\t]+/).filter(Boolean).length, 0);
  const gap = Math.max(8, Math.min(step, total / Math.max(1, wordCount - 1)));
  let w = 0;
  const at = () => Math.round(delay + w++ * gap);

  const words = (s: string, key: string): ReactNode[] =>
    s.split(/([ \n\t]+)/).map((part, i) =>
      !part || /^[ \n\t]+$/.test(part) ? (
        <Fragment key={`${key}-${i}`}>{part}</Fragment>
      ) : (
        <span key={`${key}-${i}`} className="sw" style={{ "--d": `${at()}ms` } as CSSProperties}>
          {part}
        </span>
      ),
    );

  return (
    <InView as={as} className={className} data-stream="">
      {segments.map((seg, i) => {
        if (seg.kind === "plain") return <Fragment key={i}>{words(seg.text, String(i))}</Fragment>;
        const start = Math.round(delay + w * gap);
        const inner = words(seg.text, String(i));
        return seg.kind === "mark" ? (
          <mark key={i} className="hl" style={{ "--d": `${start}ms` } as CSSProperties}>
            {inner}
          </mark>
        ) : (
          <span key={i} className="hl-ink">
            {inner}
          </span>
        );
      })}
    </InView>
  );
}
