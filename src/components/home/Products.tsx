import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StaggerGroup, StaggerItem } from "@/components/ui/motion";
import { ProductCard } from "@/components/products/ProductCard";
import { products } from "@/lib/data/products";

export default function Products() {
  return (
    <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Products"
          title="Software Built to Make a Difference."
          description="We build products to solve problems we understand — starting with Anywork365, our platform connecting customers with skilled service providers and businesses."
        />
        <StaggerGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <StaggerItem key={product.name} className="h-full">
              <ProductCard product={product} />
            </StaggerItem>
          ))}
        </StaggerGroup>
        <div className="mt-12 text-center">
          <Link
            href="/products"
            className="group inline-flex h-11 items-center gap-2 rounded-full border border-slate-200 bg-white px-6 text-sm font-semibold text-navy transition-all hover:border-blue/30 hover:text-blue"
          >
            View All Products
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}