import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { cn } from "cn";
import type { Service } from "@/lib/data/services";
import { FadeInSection } from "@/components/ui/motion";

export function ServiceDetail({ service, index }: { service: Service; index: number }) {
  const Icon = service.icon;
  const reversed = index % 2 === 1;

  return (
    <FadeInSection className="relative">
      <article
        className={cn(
          "grid items-start gap-8 rounded-3xl border border-slate-200/80 bg-white p-8 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_10px_30px_-14px_rgba(16,24,40,0.14)] sm:p-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14",
          reversed && "lg:grid-cols-[1.2fr_1fr]"
        )}
      >
        <div>
          <span className="text-5xl font-extrabold tabular-nums tracking-tight text-slate-100 sm:text-6xl">
            {service.number}
          </span>
          <span className="mt-4 flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-lightblue to-secondary text-blue ring-1 ring-blue/10">
            <Icon className="size-6" />
          </span>
          <h2 className="mt-5 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
            {service.title}
          </h2>
          <Link
            href="/contact"
            className="group mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-navy px-6 text-sm font-semibold text-white transition-all hover:bg-blue hover:shadow-lg hover:shadow-blue/25"
          >
            {service.cta}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <div>
          <p className="text-base leading-relaxed text-muted sm:text-lg">
            {service.description}
          </p>
          <h3 className="mt-6 text-sm font-semibold uppercase tracking-wider text-navy">
            Capabilities
          </h3>
          <ul className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {service.capabilities.map((capability) => (
              <li
                key={capability}
                className="flex items-center gap-2.5 text-sm text-slate-600"
              >
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-50">
                  <Check className="size-3 text-emerald-600" />
                </span>
                {capability}
              </li>
            ))}
          </ul>
        </div>
      </article>
    </FadeInSection>
  );
}