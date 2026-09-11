import type { Metadata } from "next";
import { Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/lib/data/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { contactPageSchema } from "@/lib/seo/structured-data";
import { FadeInSection } from "@/components/ui/motion";
import ContactForm from "@/components/contact/ContactForm";

const ogImage = {
  url: `${siteConfig.url}/opengraph-image`,
  width: 1200,
  height: 630,
  alt: "Contact VethanCon Technologies — Let's Build Something Great",
};

export const metadata: Metadata = {
  title: "Contact | Start a Software Project",
  description:
    "Contact VethanCon Technologies in Lagos, Nigeria to start a software project. Tell us about your SaaS, fintech, web or mobile app idea and we'll help you build it.",
  keywords: [
    "contact VethanCon",
    "software development quote Nigeria",
    "hire software developers Lagos",
    "start software project Nigeria",
    "fintech development enquiry",
  ],
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact | Start a Software Project",
    description:
      "Let's build something great together. Start a project with VethanCon Technologies.",
    url: `${siteConfig.url}/contact`,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact | Start a Software Project",
    description: "Let's build something great together.",
    images: [ogImage],
  },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={contactPageSchema()} />
      <section className="relative overflow-hidden bg-gradient-to-b from-lightblue via-background to-background px-4 pt-32 pb-20 sm:px-6 lg:px-8 lg:pt-40">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_45%_at_50%_0%,rgba(18,196,206,0.08),transparent)]"
      />
      <div className="relative mx-auto grid w-full max-w-7xl gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <FadeInSection className="max-w-lg">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue/20 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue backdrop-blur">
            <span className="size-1.5 rounded-full bg-cyan" />
            Contact
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.12] tracking-tight text-navy sm:text-5xl">
            Let&apos;s Build{" "}
            <span className="text-gradient">Something Great.</span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-navy">
            Have an idea, a product to build, or a problem worth solving? Tell
            us about it. We&apos;ll get back to you with honest, practical next
            steps.
          </p>
          <div className="mt-10 space-y-5">
            <div className="flex items-start gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-blue shadow-sm ring-1 ring-slate-100">
                <Mail className="size-5" aria-hidden />
              </span>
              <div>
                <p className="text-sm font-semibold text-navy">Email us</p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-sm text-navy transition-colors hover:text-blue"
                >
                  {siteConfig.email}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-blue shadow-sm ring-1 ring-slate-100">
                <MapPin className="size-5" aria-hidden />
              </span>
              <div>
                <p className="text-sm font-semibold text-navy">Based in</p>
                <p className="text-sm text-navy">{siteConfig.location}</p>
              </div>
            </div>
          </div>
        </FadeInSection>

        <ContactForm />
      </div>
      </section>
    </>
  );
}