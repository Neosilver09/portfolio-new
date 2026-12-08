import type { Dictionary } from "@/content/types";
import { Reveal, RevealItem } from "@/components/motion/Reveal";
import { MetricCard } from "@/components/ui/MetricCard";
import { hueClass, proofHues } from "@/lib/projectColors";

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
    </section>
  );
}
