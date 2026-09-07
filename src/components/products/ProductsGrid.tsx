"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "cn";
import { ProductCard } from "./ProductCard";
import { products, productFilters } from "@/lib/data/products";

export default function ProductsGrid() {
  const [activeFilter, setActiveFilter] = useState<(typeof productFilters)[number]>("All");

  const filteredProducts =
    activeFilter === "All"
      ? products
      : products.filter((product) => product.category === activeFilter);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter products by category"
        className="flex flex-wrap justify-center gap-2"
      >
        {productFilters.map((filter) => {
          const active = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveFilter(filter)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-all",
                active
                  ? "bg-navy text-white shadow-md shadow-navy/20"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-blue/30 hover:text-navy"
              )}
            >
              {filter}
            </button>
          );
        })}
      </div>

      <motion.div
        layout
        className="mx-auto mt-12 grid max-w-4xl gap-6 sm:grid-cols-2"
      >
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((product) => (
            <motion.div
              layout
              key={product.name}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="h-full"
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filteredProducts.length === 0 && (
        <div className="mt-10 rounded-2xl border border-dashed border-slate-200 bg-white p-10 text-center">
          <p className="text-sm text-muted">
            No products in this category yet.
          </p>
        </div>
      )}
    </div>
  );
}