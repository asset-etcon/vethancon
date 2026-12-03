import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage, ContentCard } from "@/components/ui/ContentPage";
import { companyPages } from "@/lib/data/company";

const page = companyPages.innovation;
export const metadata: Metadata = {
  title: page.label,
  description: page.description,
  alternates: { canonical: "/innovation" },
};

const focusAreas = [
  { title: "Cloud & software platforms", areas: ["Cloud and SaaS", "Distributed databases", "APIs", "Mobile applications"] },
  { title: "Intelligence & connected systems", areas: ["Artificial intelligence and machine learning", "Analytics", "Geospatial intelligence", "Internet of Things"] },
  { title: "Trust & digital ecosystems", areas: ["QR identification", "Cybersecurity", "Financial technology", "Digital marketplaces"] },
];
const framework = [
  { title: "Applications", description: "Enterprise applications, marketplaces and connected digital platforms." },
  { title: "Software engineering & APIs", description: "The engineering and integration layer connecting applications and services." },
  { title: "Data, intelligence & trust", description: "Cloud and data, AI and analytics, and digital trust." },
  { title: "Security, privacy & governance", description: "The foundation of the proposed technology framework." },
];

export default function InnovationPage() {
  return (
    <ContentPage eyebrow={page.label} title={page.title} description={page.description}>
      <h2 className="text-3xl font-bold tracking-tight text-navy">Our focus areas</h2>
      <p className="mt-4 max-w-2xl leading-relaxed text-navy">
        Exploring the technologies behind accessible, intelligent, secure and scalable digital solutions.
      </p>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {focusAreas.map((area) => (
          <ContentCard key={area.title} title={area.title}>
            <ul className="list-disc space-y-3 pl-5">
              {area.areas.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </ContentCard>
        ))}
      </div>

      <section className="mt-20" aria-labelledby="framework-title">
        <p className="text-xs font-semibold uppercase tracking-wider text-blue">Proposed framework</p>
        <h2 id="framework-title" className="mt-3 text-3xl font-bold tracking-tight text-navy">
          Connecting applications, intelligence and trust.
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-navy">
          This framework describes our intended technology approach. It is not a statement of deployed capabilities.
        </p>
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {framework.map((step, index) => (
            <li key={step.title} className="rounded-2xl border border-slate-200 bg-white p-6">
              <span className="flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue to-cyan text-sm font-bold text-white">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 text-lg font-semibold text-navy">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-navy">{step.description}</p>
            </li>
          ))}
        </ol>
        <Link href="/contact?interest=Innovation" className="mt-8 inline-flex rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue">
          Innovate With Us
        </Link>
      </section>
    </ContentPage>
  );
}
