"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  categoryMeta,
  categoryOrder,
  countByCategory,
  leadProduct,
} from "@/content/products";

export default function CategoryIndex() {
  const counts = countByCategory();
  const [active, setActive] = useState(0);
  const current = categoryOrder[active];
  const preview = leadProduct(current);

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-7">
        <ul className="border-t border-stone">
          {categoryOrder.map((c, i) => (
            <li key={c}>
              <Link
                href={`/products?category=${c}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="group flex items-center justify-between gap-6 border-b border-stone py-5 md:py-6"
              >
                <span className="flex min-w-0 items-baseline gap-5">
                  <span
                    className={`label w-6 shrink-0 transition-colors ${
                      active === i ? "text-red" : "text-graphite/50"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="truncate font-serif text-2xl leading-tight tracking-tight md:text-[2rem]">
                    {categoryMeta[c].label}
                  </span>
                </span>
                <span className="flex shrink-0 items-center gap-4">
                  <span className="hidden text-sm text-graphite md:block">
                    {categoryMeta[c].blurb}
                  </span>
                  <span className="label text-graphite/50">{counts[c]}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="lg:col-span-5">
        <div className="relative hidden aspect-[4/5] overflow-hidden bg-white lg:block">
          <AnimatePresence mode="wait">
            <motion.div
              key={preview.slug}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={preview.image}
                alt=""
                width={1080}
                height={1080}
                className="absolute inset-x-0 top-0 h-auto w-full"
              />
            </motion.div>
          </AnimatePresence>
          <span className="label absolute bottom-5 left-5 text-graphite">
            {preview.name}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:hidden">
          {categoryOrder.slice(0, 4).map((c) => {
            const p = leadProduct(c);
            return (
              <Link
                key={c}
                href={`/products?category=${c}`}
                className="group block"
              >
                <div className="relative aspect-square overflow-hidden bg-white">
                  <Image
                    src={p.image}
                    alt=""
                    width={1080}
                    height={1080}
                    sizes="45vw"
                    className="absolute inset-x-0 top-0 h-auto w-full"
                  />
                </div>
                <p className="label mt-2 text-graphite">
                  {categoryMeta[c].label}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
