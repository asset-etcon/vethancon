import Hero from "@/components/home/Hero";
import WhatWeDo from "@/components/home/WhatWeDo";
import Products from "@/components/home/Products";
import Services from "@/components/home/Services";
import WhyVethanCon from "@/components/home/WhyVethanCon";
import Process from "@/components/home/Process";
import { CTASection } from "@/components/ui/CTASection";

export default function HomePage() {
  return (
    <>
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