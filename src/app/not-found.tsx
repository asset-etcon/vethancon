import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you're looking for could not be found.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <section className="flex flex-1 items-center justify-center px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue">
          404
        </p>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-navy sm:text-5xl">
          Page Not Found.
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-navy">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Let&apos;s get you back on track.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-blue to-cyan px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue/20 transition-all duration-300 hover:shadow-xl hover:shadow-blue/30"
          >
            Back to Homepage
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-navy shadow-sm transition-all duration-300 hover:border-blue/30 hover:text-blue"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}