import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/lib/data/services";

export function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-8 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_14px_30px_-14px_rgba(8,126,232,0.24)] transition-all duration-300 hover:-translate-y-1.5 hover:border-blue/20 hover:shadow-[0_2px_4px_rgba(16,24,40,0.06),0_24px_48px_-16px_rgba(8,126,232,0.35)]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue via-cyan to-transparent opacity-60" />
      <div className="flex items-start justify-between">
        <span className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-lightblue to-secondary text-blue ring-1 ring-blue/10 transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-blue group-hover:to-cyan group-hover:text-white">
          <Icon className="size-5" />
        </span>
        <span className="text-3xl font-extrabold tabular-nums tracking-tight text-slate-100 group-hover:text-slate-200">
          {service.number}
        </span>
      </div>
      <h3 className="mt-6 text-lg font-semibold text-navy">{service.title}</h3>
      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
        {service.shortDescription}
      </p>
      <Link
        href="/services"
        className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-blue transition-colors group-hover:text-cyan"
        aria-label={`Learn more about ${service.title}`}
      >
        Learn more
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
      </Link>
    </article>
  );
}