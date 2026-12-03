import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage, ContentCard } from "@/components/ui/ContentPage";
import { companyPages } from "@/lib/data/company";

const page = companyPages.careers;
export const metadata: Metadata = {
  title: page.label,
  description: page.description,
  alternates: { canonical: "/careers" },
};

const disciplines = [
  { title: "Engineering & reliability", areas: ["Software engineering", "DevOps", "Cybersecurity", "Quality assurance"] },
  { title: "Product, design & intelligence", areas: ["Product", "UI/UX", "Data and AI", "Research"] },
  { title: "Business & growth", areas: ["Sales", "Marketing", "Customer success", "Finance, risk and compliance"] },
];

export default function CareersPage() {
  return (
    <ContentPage eyebrow={page.label} title={page.title} description={page.description}>
      <h2 className="text-3xl font-bold tracking-tight text-navy">Areas of interest</h2>
      <p className="mt-4 max-w-2xl leading-relaxed text-navy">
        Our technology ecosystem brings together engineering, design, research and business disciplines.
        These areas describe our interests, not current vacancies.
      </p>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {disciplines.map((discipline) => (
          <ContentCard key={discipline.title} title={discipline.title}>
            <ul className="list-disc space-y-3 pl-5">
              {discipline.areas.map((area) => <li key={area}>{area}</li>)}
            </ul>
          </ContentCard>
        ))}
      </div>
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-8">
        <h2 className="text-xl font-bold text-navy">Internships & continuous improvement</h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-navy">
          Internships are an area of interest. Innovation, collaboration, inclusivity and continuous improvement
          are among the values guiding our work.
        </p>
      </div>
      <section className="mt-16 rounded-3xl border border-dashed border-blue/30 bg-lightblue/50 p-8 sm:p-12" aria-labelledby="opportunities-title">
        <h2 id="opportunities-title" className="text-2xl font-bold text-navy">Future opportunities</h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-navy">
          No approved vacancies are currently listed. Check back for future opportunities.
          CV submissions are unavailable until secure handling is configured.
        </p>
        <Link href="/contact?interest=Careers" className="mt-6 inline-flex rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue">
          Careers Enquiries
        </Link>
        <p className="mt-3 text-xs text-slate-600">For general questions only. Please do not submit a CV or sensitive personal information.</p>
      </section>
    </ContentPage>
  );
}
