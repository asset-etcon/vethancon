import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ContentPage } from "@/components/ui/ContentPage";
import { companyPages } from "@/lib/data/company";
import { products } from "@/lib/data/products";

const page = companyPages.impact;
export const metadata: Metadata = {
  title: page.label,
  description: page.description,
  alternates: { canonical: "/impact" },
};

const intendedImpact = [
  { slug: "v1", goals: [8, 9], purpose: "Business productivity and digital transformation through modular enterprise software." },
  { slug: "v-inveztor", goals: [1, 8, 9], purpose: "Financial inclusion and SME growth through connections with financing providers." },
  { slug: "ochuko", goals: [3, 12, 16], purpose: "Consumer protection, public health and responsible consumption through product transparency." },
  { slug: "anyworks365", goals: [1, 8, 10], purpose: "Job creation and skilled-worker empowerment through an on-demand services marketplace." },
  { slug: "faaji247", goals: [8, 11], purpose: "Creative economy, tourism and local business growth through lifestyle discovery." },
  { slug: "watchdog112", goals: [3, 11, 16], purpose: "Public safety and resilient communities through connected emergency communication." },
  { slug: "a-matrix", goals: [8, 9, 12], purpose: "Industrial development and efficient procurement through buyer-supplier connections." },
];

export default function ImpactPage() {
  return (
    <ContentPage eyebrow={page.label} title={page.title} description={page.description}>
      <section className="impact-intro" aria-labelledby="impact-heading">
        <div>
          <p className="site-eyebrow">Our direction</p>
          <h2 id="impact-heading" className="site-about-heading">Technology in service of society.</h2>
        </div>
        <p>
          At VethanCon Technologies, our ambition extends beyond commercial success. We seek to develop
          technology that contributes to sustainable development, economic empowerment, public health,
          financial inclusion and safer communities.
        </p>
      </section>

      <section className="impact-ecosystem" aria-labelledby="ecosystem-heading">
        <div className="impact-section-heading">
          <p className="site-eyebrow">The impact map</p>
          <h2 id="ecosystem-heading">Intended impact across our ecosystem</h2>
          <p>Our alignment with the United Nations Sustainable Development Goals reflects the value we aim to create.</p>
        </div>

        <div className="impact-list">
          {intendedImpact.map((impact, index) => {
            const product = products.find((item) => item.slug === impact.slug)!;
            return (
              <article className="impact-row" key={impact.slug}>
                <div className="impact-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</div>
                <div className="impact-product">
                  <p className="impact-product-label">Product</p>
                  <h3>{product.name}</h3>
                </div>
                <div className="impact-purpose">
                  <p className="impact-product-label">Intended impact</p>
                  <p>{impact.purpose}</p>
                </div>
                <div className="impact-goals">
                  <p className="impact-product-label">Relevant SDGs</p>
                  <div className="impact-badges" aria-label="Intended SDG alignment">
                    {impact.goals.map((goal) => <span key={goal}>SDG {goal}</span>)}
                  </div>
                </div>
                {product.status === "Coming Soon" ? (
                  <span className="impact-link impact-link-muted">Coming Soon</span>
                ) : (
                  <Link href={product.url} className="impact-link" target="_blank" rel="noopener noreferrer" aria-label={`Visit ${product.name}`}>
                    Visit <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                )}
              </article>
            );
          })}

          <article className="impact-row impact-row-partnership">
            <div className="impact-index" aria-hidden="true">08</div>
            <div className="impact-product"><p className="impact-product-label">Platform</p><h3>Partnerships</h3></div>
            <div className="impact-purpose"><p className="impact-product-label">Intended impact</p><p>Collaboration across technology, finance, research, industry and the public sector.</p></div>
            <div className="impact-goals"><p className="impact-product-label">Relevant SDGs</p><div className="impact-badges"><span>SDG 17</span></div></div>
            <Link href="/partnerships" className="impact-link">Explore <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </article>
        </div>
      </section>

      <aside className="impact-disclaimer" role="note">
        <span>Impact statement</span>
        <p>These are intended contributions to the Sustainable Development Goals, rather than independently verified impact achievements.</p>
      </aside>
    </ContentPage>
  );
}
