/**
 * A tiny glassy sphere that stands for the AI, CSS only (globals.css `.ai-orb`).
 *   idle      calm gradient with a specular highlight
 *   thinking  the gradient turns slowly (only while something is working)
 *   done      settles once
 *   intro     turns once from first paint, then rests (hero, no JavaScript needed)
 * `tone="hue"` takes the context hue (project pages) instead of the AI colours.
 * No pulsing, no glow halo.
 */
export type OrbState = "idle" | "thinking" | "done" | "intro";

export function AiOrb({
  state = "idle",
  size = 18,
  tone = "ai",
  className = "",
}: {
  state?: OrbState;
  size?: number;
  tone?: "ai" | "hue";
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      data-state={state}
      data-tone={tone}
      className={`ai-orb ${className}`}
      style={{ width: size, height: size }}
    />
  );
}
