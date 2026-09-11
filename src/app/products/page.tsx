import type { Metadata } from "next";
import { Sparkles, Rocket } from "lucide-react";
import { siteConfig } from "@/lib/data/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { productsPageSchema } from "@/lib/seo/structured-data";
import { FadeInSection } from "@/components/ui/motion";
import { CTASection } from "@/components/ui/CTASection";
import ProductsGrid from "@/components/products/ProductsGrid";

const ogImage = {
  url: `${siteConfig.url}/opengraph-image`,
  width: 1200,
  height: 630,
  alt: "Products built by VethanCon Technologies — SaaS, Fintech and digital products",
};

export const metadata: Metadata = {
  title: "Products | SaaS & Fintech Products",
  description:
    "Explore products built by VethanCon Technologies — Anywork365.ng, V-One1 and more. SaaS platforms, fintech applications and digital products for the real world.",
  keywords: [
    "SaaS products Nigeria",
    "fintech products Nigeria",
    "Anywork365",
    "V-One1",
    "software products Africa",
    "VethanCon products",
  ],
  alternates: { canonical: "/products" },
  openGraph: {
    title: "Products | SaaS & Fintech Products",
    description:
      "Products built for the real world — Anywork365.ng, V-One1 and more from VethanCon Technologies.",
    url: `${siteConfig.url}/products`,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Products | SaaS & Fintech Products",
    description:
      "Software built to make a difference — SaaS, fintech and digital products from VethanCon.",
    images: [ogImage],
  },
};

const pipelineNotes = [
  {
    icon: Sparkles,
    title: "Fintech",
    description:
      "Digital financial products focused on simplifying payments and money movement.",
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
      <section className="relative overflow-hidden bg-gradient-to-b from-lightblue via-background to-background px-4 pt-32 pb-16 sm:px-6 lg:px-8 lg:pt-40">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_45%_at_50%_0%,rgba(18,196,206,0.08),transparent)]"
        />
        <div className="relative mx-auto max-w-7xl">
          <FadeInSection className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue/20 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue backdrop-blur">
              <span className="size-1.5 rounded-full bg-cyan" />
              Products
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.12] tracking-tight text-navy sm:text-5xl">
              Products Built for the{" "}
              <span className="text-gradient">Real World.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-navy">
              Software we&apos;ve built to solve real problems — for consumers,
              businesses and the people that serve them.
            </p>
          </FadeInSection>
        </div>
      </section>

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
              We&apos;re actively building new products across fintech and SaaS.
              This page grows as we ship.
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
        heading="Have a Product Idea?"
        description="We build products like the ones above — from scratch to scale. Let's talk about yours."
        buttonLabel="Start a Project"
      />
    </>
  );
}