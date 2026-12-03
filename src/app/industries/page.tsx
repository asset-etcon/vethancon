import Link from "next/link";
import type { Metadata } from "next";
import type { LucideIcon } from "lucide-react";
import {
  Landmark,
  Fuel,
  Factory,
  Utensils,
  HeartPulse,
  Zap,
  HardHat,
  ShoppingBag,
  Building2,
  Truck,
  Landmark as Government,
  Wheat,
  Cog,
  BriefcaseBusiness,
  Clapperboard,
  ArrowUpRight,
} from "lucide-react";
import { industries } from "@/lib/data/industries";
import { ContentPage } from "@/components/ui/ContentPage";

export const metadata: Metadata = {
  title: "Industries",
  description: "Explore the industries our technology ecosystem is designed to support.",
};

const industryIcons: Record<string, LucideIcon> = {
  Banking: Landmark,
  "Oil & Gas": Fuel,
  Manufacturing: Factory,
  "Food & Beverages": Utensils,
  Healthcare: HeartPulse,
  Power: Zap,
  Construction: HardHat,
  Retail: ShoppingBag,
  Hospitality: Building2,
  Logistics: Truck,
  Government,
  Agriculture: Wheat,
  Engineering: Cog,
  SMEs: BriefcaseBusiness,
  Entertainment: Clapperboard,
};

export default function IndustriesPage() {
  return (
    <ContentPage
      eyebrow="Industries"
      title="Technology shaped for your industry."
      description="Explore an ecosystem of software, marketplaces and digital platforms designed around the operating realities of businesses, institutions and communities."
    >
      <section className="industry-intro" aria-labelledby="industry-heading">
        <div>
          <p className="site-eyebrow">Industry coverage</p>
          <h2 id="industry-heading" className="site-about-heading">Built around real-world sectors.</h2>
        </div>
        <p>
          From enterprise operations and financial access to public safety and industrial procurement,
          VethanCon solutions are designed to connect people, data and opportunities across the economy.
        </p>
      </section>

      <section className="industry-directory" aria-labelledby="industry-directory-heading">
        <div className="industry-directory-heading">
          <p className="site-eyebrow">Explore sectors</p>
          <h2 id="industry-directory-heading">Find the right technology ecosystem</h2>
        </div>

        <div className="industry-grid">
          {industries.map((industry, index) => {
            const Icon = industryIcons[industry.title] ?? Building2;
            return (
              <article className="industry-card" key={industry.title}>
                <div className="industry-card-top">
                  <span className="industry-card-icon" aria-hidden="true"><Icon size={22} /></span>
                  <span className="industry-card-number">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3>{industry.title}</h3>
                <div className="industry-products" aria-label={`Technology for ${industry.title}`}>
                  {industry.products.map((product) => (
                    <Link
                      key={product.name}
                      href={product.href === "#" ? "/products" : product.href}
                      target={product.href.startsWith("http") ? "_blank" : undefined}
                      rel={product.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    >
                      <span>{product.name}</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <aside className="industry-cta">
        <div>
          <p className="site-eyebrow">Custom solutions</p>
          <h2>Do you operate in a different sector?</h2>
        </div>
        <p>Our technology teams can help assess opportunities for a platform, integration or digital transformation project.</p>
        <Link href="/contact?interest=Industries" className="industry-cta-button">
          Discuss your industry <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </aside>
    </ContentPage>
  );
}
