import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import WhatWeDo from "@/components/home/WhatWeDo";
import Products from "@/components/home/Products";
import Services from "@/components/home/Services";
import WhyVethanCon from "@/components/home/WhyVethanCon";
import Process from "@/components/home/Process";
import { CTASection } from "@/components/ui/CTASection";
import { JsonLd } from "@/components/seo/JsonLd";
import { homePageSchema } from "@/lib/seo/structured-data";
import { siteConfig } from "@/lib/data/site";

export const metadata: Metadata = {
  title: {
    absolute:
      "VethanCon Technologies | Software Company Nigeria | SaaS, Fintech & App Development",
  },
  description:
    "VethanCon Technologies is a Nigerian software company building SaaS products, fintech applications and digital products. Web & mobile app development, UI/UX design, API integration, cloud & DevOps in Lagos, Nigeria and across Africa.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title:
      "VethanCon Technologies | Software Company Nigeria | SaaS, Fintech & App Development",
    description:
      "VethanCon Technologies builds SaaS products, fintech applications and digital solutions for businesses and consumers. Based in Lagos, Nigeria — serving Africa and the world.",
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={homePageSchema()} />
      <Hero />
      <WhatWeDo />
      <Products />
      <Services />
      <WhyVethanCon />
      <Process />
      <CTASection />
    </>
  );
}