import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage, ContentCard } from "@/components/ui/ContentPage";
import { companyPages } from "@/lib/data/company";
import { products } from "@/lib/data/products";

const page = companyPages.impact;
export const metadata: Metadata = {
  title: page.label,
  description: page.description,
  alternates: { canonical: "/impact" },
};

const intendedImpact = [
  { slug: "v1", goals: [8, 9], purpose: "Business productivity through modular enterprise software." },
  { slug: "v-inveztor", goals: [1, 8, 9], purpose: "Economic opportunity by connecting businesses and individuals with financing providers." },
  { slug: "ochuko", goals: [3, 12, 16], purpose: "Consumer protection, product information and supply-chain transparency." },
  { slug: "anyworks365", goals: [1, 8, 10], purpose: "Income opportunities for artisans, technicians and independent professionals." },
  { slug: "faaji247", goals: [8, 11], purpose: "Discovery of places, events and experiences, connecting people with lifestyle businesses." },
  { slug: "watchdog112", goals: [3, 11, 16], purpose: "Improved emergency communication and connections with available responders." },
  { slug: "a-matrix", goals: [8, 9, 12], purpose: "Connections between industrial buyers, suppliers and technical service providers." },
];

export default function ImpactPage() {
  return (
    <ContentPage eyebrow={page.label} title={page.title} description={page.description}>
      <h2 className="text-3xl font-bold tracking-tight text-navy">Intended impact across our ecosystem</h2>
      <p className="mt-4 max-w-3xl leading-relaxed text-navy">
        Our proposed alignment with the United Nations Sustainable Development Goals (SDGs)
        reflects the value we aim to create. It does not represent measured impact, certification or endorsement.
      </p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {intendedImpact.map((impact) => {
          const product = products.find((item) => item.slug === impact.slug)!;
          return (
            <ContentCard key={impact.slug} title={product.name}>
              <p>{impact.purpose}</p>
              <div className="mt-5 flex flex-wrap gap-2" aria-label="Intended SDG alignment">
                {impact.goals.map((goal) => (
                  <span key={goal} className="rounded-full bg-lightblue px-3 py-1 text-xs font-semibold text-blue">SDG {goal}</span>
                ))}
              </div>
              <Link href={product.url} className="mt-6 inline-block font-semibold text-blue hover:underline">{product.status === "Coming Soon" ? "Coming Soon" : "Visit website"}</Link>
            </ContentCard>
          );
        })}
        <ContentCard title="Partnerships">
          <p>Collaboration across technology, finance, research, industry and the public sector.</p>
          <span className="mt-5 inline-block rounded-full bg-lightblue px-3 py-1 text-xs font-semibold text-blue">SDG 17</span>
          <Link href="/partnerships" className="mt-6 block font-semibold text-blue hover:underline">Explore partnerships →</Link>
        </ContentCard>
      </div>
    </ContentPage>
  );
}
