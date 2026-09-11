import type { Metadata } from "next";
import { siteConfig } from "@/lib/data/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { servicesPageSchema } from "@/lib/seo/structured-data";
import { FadeInSection } from "@/components/ui/motion";
import { CTASection } from "@/components/ui/CTASection";
import { ServiceDetail } from "@/components/services/ServiceDetail";
import { services } from "@/lib/data/services";

const ogImage = {
  url: `${siteConfig.url}/opengraph-image`,
  width: 1200,
  height: 630,
  alt: "Technology services by VethanCon Technologies — software development, fintech, SaaS and more",
};

export const metadata: Metadata = {
  title: "Services | Software Development & Technology Services",
  description:
    "Software development and technology services by VethanCon Technologies in Lagos, Nigeria — web and mobile apps, SaaS, fintech, UI/UX design, API integration, cloud & DevOps, and technology consulting.",
  keywords: [
    "software development Nigeria",
    "web app development Lagos",
    "mobile app development Nigeria",
    "SaaS development Africa",
    "fintech development",
    "UI/UX design Nigeria",
    "cloud DevOps services",
    "API integration Nigeria",
    "technology consulting Lagos",
  ],
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services | Software Development & Technology Services",
    description:
      "Technology services built around your business — from idea to production. Web, mobile, SaaS, fintech, design, cloud and consulting.",
    url: `${siteConfig.url}/services`,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Services | Software Development & Technology Services",
    description:
      "From idea to production — software engineering services by VethanCon Technologies.",
    images: [ogImage],
  },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={servicesPageSchema()} />
      <section className="relative overflow-hidden bg-gradient-to-b from-lightblue via-background to-background px-4 pt-32 pb-16 sm:px-6 lg:px-8 lg:pt-40">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_45%_at_50%_0%,rgba(18,196,206,0.08),transparent)]"
        />
        <div className="relative mx-auto max-w-7xl">
          <FadeInSection className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue/20 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue backdrop-blur">
              <span className="size-1.5 rounded-full bg-cyan" />
              Services
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.12] tracking-tight text-navy sm:text-5xl">
              Technology Services Built Around{" "}
              <span className="text-gradient">Your Business.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-navy">
              From first sketch to production infrastructure — we build, design,
              integrate and scale the technology your business runs on.
            </p>
          </FadeInSection>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-8">
          {services.map((service, index) => (
            <ServiceDetail key={service.title} service={service} index={index} />
          ))}
        </div>
      </section>

      <CTASection
        heading="Tell Us About Your Project."
        description="Whatever you're building — a web app, a mobile product, a SaaS platform or fintech — we can help."
        buttonLabel="Start a Project"
      />
    </>
  );
}