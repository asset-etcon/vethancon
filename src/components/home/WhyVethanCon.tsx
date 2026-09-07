import {
  Lightbulb,
  Building2,
  ShieldCheck,
  Sparkles,
  Handshake,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StaggerGroup, StaggerItem } from "@/components/ui/motion";

const reasons = [
  {
    icon: Lightbulb,
    title: "Product Mindset",
    description:
      "We think like a product company. Every decision is shaped by user value and business outcomes.",
  },
  {
    icon: Building2,
    title: "Scalable Architecture",
    description:
      "Systems designed to grow — from your first customer to your millionth.",
  },
  {
    icon: ShieldCheck,
    title: "Security First",
    description:
      "Security is built into the foundation of every product, not added as an afterthought.",
  },
  {
    icon: Sparkles,
    title: "Modern Technology",
    description:
      "We build with proven, modern technology stacks so your product stays fast and future-ready.",
  },
  {
    icon: Handshake,
    title: "Long-Term Partnership",
    description:
      "We stay engaged after launch — supporting, improving and scaling your product with you.",
  },
];

export default function WhyVethanCon() {
  return (
    <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Why VethanCon"
          title="A Technology Partner, Not Just a Vendor."
          description="We work like an extension of your team — combining engineering excellence with honest product thinking."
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
                  <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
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