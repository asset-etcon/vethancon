import type { Metadata } from "next";
import { Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/lib/data/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { contactPageSchema } from "@/lib/seo/structured-data";
import { FadeInSection } from "@/components/ui/motion";
import ContactForm from "@/components/contact/ContactForm";

export const metadata: Metadata = { title: "Contact VethanCon", description: "Connect with VethanCon about products, partnerships, investment, careers and support." };

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ interest?: string }> }) {
  const { interest } = await searchParams;
  const enabled = Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_RECIPIENTS && process.env.CONTACT_FROM_EMAIL);
  return (
    <>
      <JsonLd data={contactPageSchema()} />
      <section className="relative overflow-hidden site-page-hero px-4 sm:px-6 lg:px-8">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_45%_at_50%_0%,rgba(18,196,206,0.08),transparent)]"
      />
      <div className="relative mx-auto grid w-full max-w-7xl gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <FadeInSection className="max-w-lg">
          <span className="site-eyebrow block">

            Contact
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.12] tracking-tight text-navy sm:text-5xl">
            Let&apos;s Build{" "}
            <span className="text-gradient">Something Remarkable Together.</span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-navy">
            Connect with us about our products, partnerships, investment opportunities, careers or support.
          </p>
          <div className="mt-10 space-y-5">
            {siteConfig.email && (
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
            )}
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

        <ContactForm interest={interest} enabled={enabled} />
      </div>
      </section>
    </>
  );
}