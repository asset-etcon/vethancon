import type { Metadata } from "next";
import Image from "next/image";
import {
  Target,
  Eye,
  Compass,
  Layers,
  ShieldCheck,
  Rocket,
  Lightbulb,
  Building2,
} from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { aboutPageSchema } from "@/lib/seo/structured-data";

import { CTASection } from "@/components/ui/CTASection";

export const metadata: Metadata = { title: "About VethanCon", description: "A Nigerian technology innovation and software solutions company with an African market focus and global ambitions." };

const values = [{icon: Lightbulb, title: "Innovation", description: "A guiding value in how we develop technology and work with people."},{icon: ShieldCheck, title: "Integrity", description: "A guiding value in how we develop technology and work with people."},{icon: Building2, title: "Excellence", description: "A guiding value in how we develop technology and work with people."},{icon: Compass, title: "Collaboration", description: "A guiding value in how we develop technology and work with people."},{icon: Lightbulb, title: "Security", description: "A guiding value in how we develop technology and work with people."},{icon: ShieldCheck, title: "Impact", description: "A guiding value in how we develop technology and work with people."},{icon: Building2, title: "Inclusivity", description: "A guiding value in how we develop technology and work with people."},{icon: Compass, title: "Continuous Improvement", description: "A guiding value in how we develop technology and work with people."}];

const approach = [
  {
    icon: Layers,
    title: "Understand the Problem",
    description:
      "Every product starts with a real problem. We research, ask sharp questions and define what success actually looks like.",
  },
  {
    icon: Rocket,
    title: "Build for Scale",
    description:
      "We design architecture and systems that can handle growth — from day one to enterprise scale.",
  },
  {
    icon: ShieldCheck,
    title: "Ship With Confidence",
    description:
      "Quality, testing and secure practices built into every release. We ship software we'd use ourselves.",
  },
  {
    icon: Building2,
    title: "Grow Together",
    description:
      "Launch is the beginning. We keep improving, measuring and building with you over the long term.",
  },
];

export default function AboutPage() {
  return <>
    <JsonLd data={aboutPageSchema()} />
    <section className="site-about-hero">
      <div className="site-container site-about-hero-grid">
        <div>
          <p className="site-eyebrow">About us</p>
          <h1>Innovating today.<br /><em>Transforming tomorrow.</em></h1>
          <p className="site-page-intro">VethanCon Technologies Limited is a Nigerian technology innovation and software solutions company with an African market focus and global ambitions. Our diversified portfolio spans enterprise software, financial technology, digital trust, marketplaces, lifestyle, public safety and industrial technology.</p>
        </div>
        <Image src="/vett.jpg" alt="The VethanCon team at an industry exhibition" width={4104} height={2736} priority sizes="(max-width: 760px) 89vw, 45vw" className="site-about-image" />
      </div>
    </section>
    <section className="site-about-section">
      <div className="site-container site-about-split">
        <div><p className="site-eyebrow">Who we are</p><h2 className="site-about-heading">A software and<br />product company.</h2></div>
        <div className="site-about-copy"><p>Technology should create opportunities, solve complex problems, improve productivity, strengthen trust and transform how people and businesses interact with the world.</p><p>Our purpose is to harness technology to create meaningful and sustainable value. Our solutions are designed in Africa, with global possibilities in mind.</p></div>
      </div>
    </section>
    <section className="site-about-section site-purpose">
      <div className="site-container site-purpose-grid">
        <article><Target size={32} aria-hidden="true" /><h2>Our mission</h2><p>To develop accessible, intelligent, secure and scalable technology platforms that solve real-world problems, improve productivity, expand economic opportunities and enhance quality of life.</p></article>
        <article><Eye size={32} aria-hidden="true" /><h2>Our vision</h2><p>To become a globally recognized African technology company delivering innovative digital solutions that transform businesses, industries and societies.</p></article>
      </div>
    </section>
    <section className="site-about-section">
      <div className="site-container">
        <p className="site-eyebrow">What makes us different</p><h2 className="site-about-heading">The values that guide us.</h2>
        <div className="site-values-grid">{values.map(value => { const Icon = value.icon; return <article className="site-card" key={value.title}><Icon size={28} aria-hidden="true" /><h3>{value.title}</h3><p>{value.description}</p></article>; })}</div>
      </div>
    </section>
    <section className="site-about-section site-approach">
      <div className="site-container">
        <p className="site-eyebrow">Our approach</p><h2 className="site-about-heading">From idea to impact.</h2>
        <div className="site-approach-grid">{approach.map(item => { const Icon = item.icon; return <article key={item.title}><Icon size={28} aria-hidden="true" /><h3>{item.title}</h3><p>{item.description}</p></article>; })}</div>
      </div>
    </section>
    <CTASection heading="Let's Build What Matters." description="Whether it's a product, platform or partnership — let's start building software that works." />
  </>;
}