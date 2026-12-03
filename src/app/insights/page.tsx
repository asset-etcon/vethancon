import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage } from "@/components/ui/ContentPage";
import { companyPages } from "@/lib/data/company";

const page = companyPages.insights;
export const metadata: Metadata = {
  title: page.label,
  description: page.description,
  alternates: { canonical: "/insights" },
};
const topics = [
  "Corporate news", "Product updates", "Enterprise technology", "Fintech",
  "Digital trust", "Industrial technology", "Lifestyle", "Research",
  "Customer success", "Sustainability",
];

export default function InsightsPage() {
  return (
    <ContentPage eyebrow={page.label} title={page.title} description={page.description}>
      <h2 className="text-3xl font-bold tracking-tight text-navy">Topics we plan to explore</h2>
      <p className="mt-4 max-w-2xl leading-relaxed text-navy">
        Perspectives on our company, products and the technologies shaping businesses, industries and everyday life.
      </p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {topics.map((topic) => (
          <li key={topic} className="rounded-2xl border border-slate-200 bg-white px-6 py-5 font-semibold text-navy shadow-sm">
            {topic}
          </li>
        ))}
      </ul>
      <section className="mt-16 rounded-3xl border border-dashed border-blue/30 bg-lightblue/50 px-6 py-14 text-center sm:px-12" aria-labelledby="articles-title">
        <p className="text-xs font-semibold uppercase tracking-wider text-blue">Latest insights</p>
        <h2 id="articles-title" className="mt-4 text-3xl font-bold tracking-tight text-navy">More to come.</h2>
        <p className="mx-auto mt-4 max-w-xl leading-relaxed text-navy">
          No approved articles are available yet. Visit again for corporate news, product updates and insights.
        </p>
        <Link href="/products" className="mt-8 inline-flex rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue">
          Explore Our Products
        </Link>
      </section>
    </ContentPage>
  );
}
