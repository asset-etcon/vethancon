import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeInSection } from "./motion";

interface CTASectionProps {
  heading?: string;
  description?: string;
  buttonLabel?: string;
  buttonHref?: string;
}

export function CTASection({
  heading = "Have an Idea Worth Building?",
  description = "Let's turn your idea into a digital product that people can use and businesses can grow with.",
  buttonLabel = "Start a Project",
  buttonHref = "/contact",
}: CTASectionProps) {
  return (
    <section className="relative px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <FadeInSection className="relative overflow-hidden rounded-[2rem] bg-navy px-6 py-16 text-center shadow-2xl shadow-navy/30 sm:px-12 sm:py-20">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-blue/30 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full bg-cyan/20 blur-3xl"
          />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {heading}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {description}
            </p>
            <Link
              href={buttonHref}
              className="group mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-r from-blue to-cyan px-7 text-sm font-semibold text-white shadow-lg shadow-blue/30 transition-all hover:shadow-xl hover:shadow-cyan/30 hover:brightness-110"
            >
              {buttonLabel}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}