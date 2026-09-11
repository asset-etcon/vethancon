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
import { siteConfig } from "@/lib/data/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { aboutPageSchema } from "@/lib/seo/structured-data";
import { FadeInSection, StaggerGroup, StaggerItem } from "@/components/ui/motion";
import { CTASection } from "@/components/ui/CTASection";
import { Team } from "@/components/about/Team";

const ogImage = {
  url: `${siteConfig.url}/opengraph-image`,
  width: 1200,
  height: 630,
  alt: "About VethanCon Technologies — Building Technology With Purpose",
};

export const metadata: Metadata = {
  title: "About Us | Nigerian Software Company",
  description:
    "Learn about VethanCon Technologies — a Nigerian software company in Lagos building SaaS products, fintech applications, digital products and technology services for businesses across Africa and the world.",
  keywords: [
    "software company Nigeria",
    "Lagos software company",
    "about VethanCon Technologies",
    "product company Africa",
    "African software company",
  ],
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Us | Nigerian Software Company",
    description:
      "Building technology with purpose — SaaS products, fintech applications and digital products for a global market. Based in Lagos, Nigeria.",
    url: `${siteConfig.url}/about`,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | Nigerian Software Company",
    description:
      "VethanCon Technologies — building technology with purpose from Lagos, Nigeria.",
    images: [ogImage],
  },
};

const values = [
  {
    icon: Lightbulb,
    title: "Product Thinking",
    description:
      "We focus on the problem, the user and the outcome — not just the code.",
  },
  {
    icon: ShieldCheck,
    title: "Security & Trust",
    description:
      "For fintech and business software, trust is the product. We engineer for it.",
  },
  {
    icon: Building2,
    title: "Built to Last",
    description:
      "We architect products that grow with your business instead of holding it back.",
  },
  {
    icon: Compass,
    title: "Clear Direction",
    description:
      "Honest advice and transparent communication at every stage of your project.",
  },
];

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
  return (
    <>
      <JsonLd data={aboutPageSchema()} />
      <section className="relative overflow-hidden bg-gradient-to-b from-lightblue via-background to-background px-4 pt-32 pb-16 sm:px-6 lg:px-8 lg:pt-40">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_45%_at_50%_0%,rgba(18,196,206,0.08),transparent)]"
        />
        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-4 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <FadeInSection className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue/20 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue backdrop-blur">
              <span className="size-1.5 rounded-full bg-cyan" />
              About us
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.12] tracking-tight text-navy sm:text-5xl">
              Building Technology With{" "}
              <span className="text-gradient">Purpose.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy">
              VethanCon Technologies is a software company from Nigeria building
              SaaS applications, fintech technology and digital products for
              businesses and consumers across the world. We turn ideas into
              software that people use and businesses grow with.
            </p>
          </FadeInSection>
          <FadeInSection delay={0.15} className="relative">
            <div
              aria-hidden
              className="absolute left-1/2 top-1/2 -z-10 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-blue/20 to-cyan/20 blur-3xl"
            />
            <Image
              src="/vett.jpg"
              alt="VethanCon Technologies — building technology with purpose"
              width={4104}
              height={2736}
              priority
              className="h-auto w-full rounded-3xl border border-slate-200/60 object-cover shadow-[0_1px_2px_rgba(16,24,40,0.04),0_20px_48px_-20px_rgba(8,22,52,0.25)]"
            />
          </FadeInSection>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <FadeInSection className="grid items-start gap-12 lg:grid-cols-2">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-blue">
                Who we are
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                A Software and Product Company.
              </h2>
            </div>
            <div className="space-y-5 text-base leading-relaxed text-navy">
              <p>
                We&apos;re a software company — not a generic dev shop. VethanCon
                builds its own products, develops fintech technology, and helps
                businesses turn ideas into digital products that deliver
                measurable value.
              </p>
              <p>
                Our work spans web and mobile applications, SaaS platforms,
                financial technology, API integrations, cloud infrastructure and
                technology consulting. We bring a genuine product mindset to
                every engagement, whether we&apos;re building for a client or
                shipping our own product.
              </p>
            </div>
          </FadeInSection>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 lg:grid-cols-2">
            <FadeInSection className="group relative overflow-hidden rounded-3xl bg-navy p-10 text-white shadow-xl shadow-navy/20">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-blue/25 blur-3xl"
              />
              <Target className="size-10 text-cyan" />
              <h2 className="mt-6 text-2xl font-bold tracking-tight sm:text-3xl">
                Our Mission
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                To build technology that solves meaningful problems and creates
                measurable value for businesses and their customers.
              </p>
            </FadeInSection>
            <FadeInSection
              delay={0.1}
              className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue to-cyan p-10 text-white shadow-xl shadow-blue/20"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -right-16 -bottom-16 size-56 rounded-full bg-white/15 blur-3xl"
              />
              <Eye className="size-10 text-white" />
              <h2 className="mt-6 text-2xl font-bold tracking-tight sm:text-3xl">
                Our Vision
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/90">
                To become a leading African technology company building products
                and digital infrastructure for a global market.
              </p>
            </FadeInSection>
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <FadeInSection className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-blue">
              What makes us different
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              We Think Like Builders, Not Vendors.
            </h2>
          </FadeInSection>
          <StaggerGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <StaggerItem key={value.title} className="h-full">
                  <article className="relative h-full overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-8 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_14px_30px_-14px_rgba(8,126,232,0.24)] transition-all duration-300 hover:-translate-y-1.5 hover:border-blue/20 hover:shadow-[0_2px_4px_rgba(16,24,40,0.06),0_24px_48px_-16px_rgba(8,126,232,0.35)]">
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue via-cyan to-transparent opacity-60" />
                    <span className="flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-lightblue to-secondary text-blue ring-1 ring-blue/10">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="mt-5 text-base font-semibold text-navy">
                      {value.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-navy">
                      {value.description}
                    </p>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <FadeInSection className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-blue">
              Our approach
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              How We Take Products From Idea to Impact.
            </h2>
          </FadeInSection>
          <StaggerGroup className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2">
            {approach.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <div className="flex gap-5">
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue to-cyan text-white shadow-lg shadow-blue/20">
                      <Icon className="size-5" />
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-navy">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-navy">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      <Team />

      <CTASection
        heading="Let's Build What Matters."
        description="Whether it's a product, platform or partnership — let's start building software that works."
      />
    </>
  );
}