import type { Dictionary } from "@/content/types";
import { Reveal, RevealItem } from "@/components/motion/Reveal";
import { MetricCard } from "@/components/ui/MetricCard";
import { OrgLogo } from "@/components/ui/OrgLogo";
import { logos, orgRow, type LogoId } from "@/lib/logos";
import { hueClass, proofHues } from "@/lib/projectColors";

/** Display height (px) of each logo in the row: set so the marks look the same weight. */
const rowHeight: Partial<Record<LogoId, number>> = { "gt-asdl": 30, "air-france": 13, airbus: 13 };

export function ProofStrip({ dict }: { dict: Dictionary }) {
  return (
    <section aria-label={dict.ui.keyNumbers} className="mx-auto w-full max-w-[1120px] px-5 pt-16 sm:px-8 sm:pt-20">
      <Reveal as="ul" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
        {dict.proof.map((m, i) => (
          <RevealItem as="li" key={m.label} className={hueClass[proofHues[i] ?? "blue"]}>
            <MetricCard metric={m} sourceLabel={dict.ui.source} generated />
          </RevealItem>
        ))}
      </Reveal>
      <Reveal className="mt-12 flex flex-col items-center gap-5 sm:mt-14" amount={0.4}>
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
