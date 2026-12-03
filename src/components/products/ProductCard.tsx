import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import type { Product } from "@/lib/data/products";
import { cn } from "cn";

const statusStyles: Record<Product["status"], string> = {
  "Coming Soon": "bg-amber-50 text-amber-700 ring-amber-200",
  "Product overview": "bg-slate-100 text-slate-600 ring-slate-200",
};

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-8 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_14px_30px_-14px_rgba(8,126,232,0.24)] transition-all duration-300 hover:-translate-y-1.5 hover:border-blue/20 hover:shadow-[0_2px_4px_rgba(16,24,40,0.06),0_24px_48px_-16px_rgba(8,126,232,0.35)]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue via-cyan to-transparent opacity-60" />
      <div className="flex items-start justify-between">
        {product.logo ? (
          <Image
            src={product.logo}
            alt={`${product.name} logo`}
            width={683}
            height={440}
            className="h-12 w-auto rounded-lg object-contain"
          />
        ) : (
          <span className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-tr from-lightblue to-secondary text-navy ring-1 ring-blue/10">
            <span className="text-base font-extrabold tracking-tight">
              {product.name.charAt(0)}
            </span>
          </span>
        )}
        <span
          className={cn(
            "rounded-full px-3 py-1 text-xs font-semibold ring-1",
            statusStyles[product.status]
          )}
        >
          {product.status}
        </span>
      </div>

      <div className="mt-6">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue">
          {product.category}
        </span>
        <h3 className="mt-2 text-xl font-bold tracking-tight text-navy">
          {product.name}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-navy">
          {product.description}
        </p>
      </div>

      <p className="mt-6 text-xs font-semibold text-blue">Planned capabilities</p>
      <ul className="mt-3 space-y-2.5">
        {product.features.slice(0, 4).map((feature) => (
          <li
            key={feature}
            className="flex items-center gap-2.5 text-sm font-medium text-slate-700"
          >
            <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 ring-1 ring-emerald-100">
              <Check className="size-3 text-emerald-600" />
            </span>
            {feature}
          </li>
        ))}
      </ul>

      {product.url && (
        <Link
          href={product.url}
          className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-blue transition-colors group-hover:text-cyan"
          aria-label={`${product.status === "Coming Soon" ? "Coming soon:" : "Visit"} ${product.name}`}
        >
          {product.status === "Coming Soon" ? "Coming Soon" : "Visit website"}
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      )}
    </article>
  );
}