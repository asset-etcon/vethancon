import {
  Lightbulb,
  Building2,
  ShieldCheck,
  Sparkles,
  Handshake,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StaggerGroup, StaggerItem } from "@/components/ui/motion";

const reasons = [{icon: Lightbulb, title: "Diversified ecosystem", description: "Industry-driven solutions connecting business, finance, trust and everyday life."},{icon: Building2, title: "African understanding", description: "African market understanding with a global outlook."},{icon: ShieldCheck, title: "Security by design", description: "Security and modular software as design principles."},{icon: Sparkles, title: "Customer-centric innovation", description: "Designing technology around real-world needs."},{icon: Handshake, title: "Sustainable innovation", description: "Creating meaningful value through collaboration and continuous improvement."}];

export default function WhyVethanCon() {
  return (
    <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Why VethanCon"
          title="Designed Around Purpose."
          description="The principles guiding our product ecosystem and technology development."
        />
        <StaggerGroup className="mt-14 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-5">
          {reasons.map((reason) => {
            const Icon = reason.icon;
            return (
              <StaggerItem key={reason.title} className="h-full">
                <article className="group relative h-full rounded-2xl border border-slate-100 bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue/20 hover:bg-white hover:shadow-lg hover:shadow-navy/10">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-lightblue to-secondary text-blue ring-1 ring-blue/10 transition-colors duration-300 group-hover:from-blue group-hover:to-cyan group-hover:text-white">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-4 text-sm font-semibold leading-snug text-navy sm:text-base">
                    {reason.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-navy sm:text-sm">
                    {reason.description}
                  </p>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}