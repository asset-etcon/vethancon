import { PageHero } from "@/components/ui/ContentPage";
import type { Metadata } from "next";
import { Sparkles, Rocket } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { productsPageSchema } from "@/lib/seo/structured-data";
import { FadeInSection } from "@/components/ui/motion";
import { CTASection } from "@/components/ui/CTASection";
import ProductsGrid from "@/components/products/ProductsGrid";

export const metadata: Metadata = { title: "Our Product Ecosystem", description: "Explore V1, V-Inveztor, OCHUKO, Anyworks365, Faaji247, Watchdog112 and a-matrix.ng." };

const pipelineNotes = [
  {
    icon: Sparkles,
    title: "Fintech",
    description:
      "A financing marketplace designed to connect borrowers, financiers and investors.",
  },
  {
    icon: Rocket,
    title: "SaaS",
    description:
      "Software platforms that solve specific business and consumer problems.",
  },
];

export default function ProductsPage() {
  return (
    <>
      <JsonLd data={productsPageSchema()} />
      <PageHero eyebrow="Products" title="Products built for the real world." description="A growing ecosystem designed to connect people, businesses, capital, information and opportunities. Availability is subject to development and launch confirmation." />

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <ProductsGrid />
        </div>
      </section>

      <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <FadeInSection className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue/20 bg-lightblue px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-blue">
              <span className="size-1.5 rounded-full bg-cyan animate-pulse" />
              In the pipeline
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              We&apos;re Building What&apos;s Next.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-navy sm:text-lg">
              Explore planned capabilities across our seven technology categories. Product overviews do not confirm availability.
            </p>
          </FadeInSection>
          <div className="mx-auto mt-12 grid max-w-3xl gap-6 sm:grid-cols-2">
            {pipelineNotes.map((note) => {
              const Icon = note.icon;
              return (
                <FadeInSection key={note.title}>
                  <article className="flex h-full items-start gap-4 rounded-2xl border border-slate-100 bg-background p-6">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue to-cyan text-white shadow-lg shadow-blue/20">
                      <Icon className="size-5" />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-navy">
                        {note.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-navy">
                        {note.description}
                      </p>
                    </div>
                  </article>
                </FadeInSection>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection
        heading="Explore the Possibilities."
        description="Connect with us about products, partnerships and investment opportunities."
        buttonLabel="Make an Enquiry"
      />
    </>
  );
}