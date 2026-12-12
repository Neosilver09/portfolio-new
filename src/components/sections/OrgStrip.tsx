import type { Dictionary } from "@/content/types";
import { Reveal, RevealItem } from "@/components/motion/Reveal";
import { OrgLogo } from "@/components/ui/OrgLogo";
import { logos, orgRow, type LogoId } from "@/lib/logos";

/** Display height (px) of each logo in the row: set so the marks look the same weight. */
const rowHeight: Partial<Record<LogoId, number>> = { "gt-asdl": 30, "air-france": 13, airbus: 13 };

/** The quiet row of organisation logos under the hero. */
export function OrgStrip({ dict }: { dict: Dictionary }) {
  return (
    <section aria-label={dict.ui.orgs} className="mx-auto w-full max-w-[1120px] px-5 pt-16 sm:px-8 sm:pt-20">
      <Reveal className="flex flex-col items-center gap-5" amount={0.4}>
        <RevealItem as="p" className="label-mono text-muted">
          {dict.ui.orgs}
        </RevealItem>
        <RevealItem as="ul" className="flex flex-wrap items-center justify-center gap-x-12 gap-y-5">
          {orgRow
            .filter((id) => logos[id].on)
            .map((id) => (
              <li key={id}>
                <OrgLogo id={id} height={rowHeight[id] ?? 20} label />
              </li>
            ))}
        </RevealItem>
      </Reveal>
    </section>
  );
}
