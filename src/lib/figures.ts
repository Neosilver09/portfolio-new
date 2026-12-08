import type { Project } from "@/content/types";

/**
 * Per-page figure numbers, in reading order: hero media, then every figure-like
 * block of every part (each media item of a figure block counts), then the gallery.
 */
export interface FigureNumbers {
  hero?: number;
  /** parts[p][b] = numbers of block b of part p (one per media item, or one). */
  parts: number[][][];
  gallery: number[];
}

export function numberFigures(project: Project): FigureNumbers {
  let n = 0;
  const hero = project.heroMedia ? ++n : undefined;
  const parts = project.parts.map((part) =>
    part.blocks.map((block) => {
      switch (block.type) {
        case "figure":
          return block.media.map(() => ++n);
        case "chart":
        case "diagram":
        case "demo":
          return [++n];
        default:
          return [];
      }
    }),
  );
  const gallery = (project.gallery ?? []).map(() => ++n);
  return { hero, parts, gallery };
}
