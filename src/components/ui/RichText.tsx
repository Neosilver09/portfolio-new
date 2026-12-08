import { Fragment } from "react";

/**
 * Lightweight highlight markup for content strings, rendered without
 * dangerouslySetInnerHTML (server-safe, no client JS):
 *   `**text**` -> <mark class="hl">, a marker stroke in the context hue
 *   `[[text]]` -> <span class="hl-ink">, coloured ink, no background
 * The colour follows the nearest `hue-*` class (lib/projectColors.ts), blue by default.
 * At most one per paragraph, on its single most decisive fact.
 * Use `plainText()` wherever a string must stay plain (titles, meta, alt, aria).
 */

export type RichSegment = { text: string; kind: "plain" | "mark" | "ink" };

const TOKEN = /\*\*(.+?)\*\*|\[\[(.+?)\]\]/g;

export function parseRich(input: string): RichSegment[] {
  const out: RichSegment[] = [];
  let last = 0;
  for (const m of input.matchAll(TOKEN)) {
    const i = m.index ?? 0;
    if (i > last) out.push({ text: input.slice(last, i), kind: "plain" });
    out.push(m[1] !== undefined ? { text: m[1], kind: "mark" } : { text: m[2], kind: "ink" });
    last = i + m[0].length;
  }
  if (last < input.length) out.push({ text: input.slice(last), kind: "plain" });
  return out;
}

/** The text without its markers. */
export function plainText(input: string): string {
  return input.replace(TOKEN, (_, a?: string, b?: string) => a ?? b ?? "");
}

export function RichSegments({ segments }: { segments: RichSegment[] }) {
  return (
    <>
      {segments.map((s, i) =>
        s.kind === "mark" ? (
          <mark key={i} className="hl">
            {s.text}
          </mark>
        ) : s.kind === "ink" ? (
          <span key={i} className="hl-ink">
            {s.text}
          </span>
        ) : (
          <Fragment key={i}>{s.text}</Fragment>
        ),
      )}
    </>
  );
}

export function RichText({ text }: { text: string }) {
  return <RichSegments segments={parseRich(text)} />;
}
