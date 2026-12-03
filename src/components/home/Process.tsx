"use client";

import { Search, PencilRuler, Rocket, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProcessStep } from "@/components/ui/ProcessStep";

const processSteps = [{number: "01",icon: Search, title: "Applications", description: "Enterprise software, digital marketplaces and connected technology platforms."},{number: "02",icon: PencilRuler, title: "Engineering & APIs", description: "Software engineering and APIs connecting applications and services."},{number: "03",icon: Rocket, title: "Data & Intelligence", description: "Cloud and data, AI and analytics, and digital trust."},{number: "04",icon: TrendingUp, title: "Governance", description: "Security, privacy and governance across the proposed framework."}];

export default function Process() {
  return (
    <section className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_40%_at_80%_10%,rgba(18,196,206,0.07),transparent)]"
      />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Innovation"
          title="Building the Next Generation of Digital Solutions."
          description="Our proposed framework connects applications, engineering, intelligence and responsible governance."
        />
        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {processSteps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: i * 0.15,
                ease: [0.21, 0.47, 0.32, 0.98],
              }}
              className="relative"
            >
              {i < processSteps.length - 1 && (
                <div
                  aria-hidden
                  className="absolute left-16 top-6 hidden h-px w-[calc(100%-3rem)] bg-gradient-to-r from-blue/30 to-transparent lg:block"
                />
              )}
              <ProcessStep
                number={step.number}
                title={step.title}
                description={step.description}
                icon={step.icon}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}