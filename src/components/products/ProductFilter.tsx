"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import ProductCard from "./ProductCard";
import {
  categoryMeta,
  categoryOrder,
  countByCategory,
  type Product,
  type ProductCategory,
} from "@/content/products";

type Filter = ProductCategory | "all";

export default function ProductFilter({
  products,
  initial = "all",
}: {
  products: Product[];
  initial?: Filter;
}) {
  const [active, setActive] = useState<Filter>(initial);
  const counts = countByCategory();

  const shown =
    active === "all" ? products : products.filter((p) => p.category === active);

  const filters: Filter[] = ["all", ...categoryOrder];

  return (
    <div>
      <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:px-0">
        {filters.map((f) => {
          const isActive = active === f;
          const label = f === "all" ? "All products" : categoryMeta[f].label;
          const count = f === "all" ? products.length : counts[f];
          return (
            <button
              key={f}
              type="button"
              onClick={() => setActive(f)}
              aria-pressed={isActive}
              className={`flex shrink-0 items-center gap-2 border px-4 py-2.5 text-[12px] tracking-tight transition-colors duration-300 ${
                isActive
                  ? "border-ink bg-ink text-paper"
                  : "border-stone bg-transparent text-ink/70 hover:border-ink/40 hover:text-ink"
              }`}
            >
              <span>{label}</span>
              <span
                className={`label ${isActive ? "text-paper/45" : "text-graphite/50"}`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <motion.div
        layout
        className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((product) => (
            <motion.div
              key={product.slug}
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <p className="mt-10 text-xs text-graphite" aria-live="polite">
        Showing {shown.length} of {products.length} products.
      </p>
    </div>
  );
}
