import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StaggerGroup, StaggerItem } from "@/components/ui/motion";
import { ContentCard } from "@/components/ui/ContentPage";
import { industries } from "@/lib/data/industries";

export default function Services() {
  return (
    <section
      className="relative isolate overflow-hidden bg-cover bg-center px-4 py-20 sm:px-6 lg:px-8"
      style={{ backgroundImage: "url('/sec.png')" }}
    >
      <div
        className="absolute inset-0 z-0 bg-[linear-gradient(135deg,rgba(4,12,35,0.96),rgba(8,22,52,0.88),rgba(4,12,35,0.94))]"
        aria-hidden
      />
      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Industries"
          title="Technology Across Industries."
          description="Industry-driven solutions designed for businesses, institutions and communities."
          className="[&_h2]:text-white [&_p]:text-slate-200 [&_span]:border-white/20 [&_span]:bg-white/90"
        />
        <StaggerGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {industries.slice(0, 8).map((industry) => (
            <StaggerItem key={industry.title} className="h-full">
              <ContentCard title={industry.title}><div className="space-y-2">{industry.products.map(p => <Link key={p.name} className="block text-blue" href={p.href}>{p.name} →</Link>)}</div></ContentCard>
            </StaggerItem>
          ))}
        </StaggerGroup>
        <div className="mt-12 text-center">
          <Link
            href="/industries"
            className="group inline-flex h-11 items-center gap-2 rounded-full border border-slate-200 bg-white px-6 text-sm font-semibold text-navy transition-all hover:border-blue/30 hover:text-blue"
          >
            Explore All Industries
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}