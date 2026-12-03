import { Layers, Wallet, MonitorSmartphone } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StaggerGroup, StaggerItem } from "@/components/ui/motion";

const cards = [{icon: Layers, title: "Enterprise Technology", description: "Modular enterprise software for business operations.", accent: "from-blue to-cyan"},{icon: Wallet, title: "Financial Technology", description: "Financing marketplaces connecting businesses and capital.", accent: "from-blue to-cyan"},{icon: MonitorSmartphone, title: "Digital Trust", description: "Product authentication, traceability and consumer protection.", accent: "from-blue to-cyan"},{icon: Layers, title: "Digital Marketplaces", description: "Connecting households and businesses with skilled professionals.", accent: "from-blue to-cyan"},{icon: Wallet, title: "Lifestyle Technology", description: "Discover places, events and shared experiences.", accent: "from-blue to-cyan"},{icon: MonitorSmartphone, title: "Public Safety Technology", description: "Connected communities and emergency communication.", accent: "from-blue to-cyan"},{icon: Layers, title: "Industrial Technology", description: "Industrial sourcing, equipment and technical services.", accent: "from-blue to-cyan"}];

export default function WhatWeDo() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Technology with purpose"
          title="Connecting Possibilities. Transforming Lives."
          description="Technology should do more than automate processes. It should create opportunities, solve complex problems, improve productivity, strengthen trust and transform how people and businesses interact with the world. Our solutions are designed in Africa, with global possibilities in mind."
        />
        <StaggerGroup className="mt-14 grid gap-6 md:grid-cols-3">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <StaggerItem key={card.title}>
                <article className="group relative h-full overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-8 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_14px_30px_-14px_rgba(8,126,232,0.24)] transition-all duration-300 hover:-translate-y-1.5 hover:border-blue/20 hover:shadow-[0_2px_4px_rgba(16,24,40,0.06),0_24px_48px_-16px_rgba(8,126,232,0.35)]">
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue via-cyan to-transparent opacity-60" />
                  <div
                    aria-hidden
                    className={`absolute -top-20 -right-20 size-40 rounded-full bg-gradient-to-br ${card.accent} opacity-[0.08] transition-opacity duration-300 group-hover:opacity-15`}
                  />
                  <span className="relative flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-lightblue to-secondary text-blue ring-1 ring-blue/10">
                    <Icon className="size-6" />
                  </span>
                  <h3 className="relative mt-6 text-xl font-bold tracking-tight text-navy">
                    {card.title}
                  </h3>
                  <p className="relative mt-3 text-sm leading-relaxed text-navy">
                    {card.description}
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