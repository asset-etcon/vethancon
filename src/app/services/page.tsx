import { PageHero } from "@/components/ui/ContentPage";
import type { Metadata } from "next";
import { siteConfig } from "@/lib/data/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { servicesPageSchema } from "@/lib/seo/structured-data";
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
      <PageHero eyebrow="Services" title="Technology services built around your business." description="From first sketch to production infrastructure — we build, design, integrate and scale the technology your business runs on." />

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