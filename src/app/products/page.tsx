import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import PageHeader from "@/components/site/PageHeader";
import ProductFilter from "@/components/products/ProductFilter";
import SectionOpener from "@/components/ui/SectionOpener";
import Button from "@/components/ui/Button";
import Reveal from "@/components/motion/Reveal";
import { products, categoryOrder, categoryMeta, type ProductCategory } from "@/content/products";
import { waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Products — 35 items across seven categories",
  description:
    "The full SKPE range: drinkers, feeders, climate control, transport crates, brooding equipment, farm essentials and complete EC farm systems — with specifications for every product.",
  alternates: { canonical: "/products" },
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const initial =
    category && categoryOrder.includes(category as ProductCategory)
      ? (category as ProductCategory)
      : "all";

  return (
    <>
      <PageHeader
        eyebrow="Products & services"
        title="35 products. Seven categories. One factory floor."
        deck="Every item below is moulded or assembled by us, and every one has a specification page — dimensions, capacity, material and the details that decide whether it survives a shed."
        meta={[
          { label: "Range", value: "35 products" },
          { label: "Categories", value: "7" },
          { label: "Manufactured", value: "Kondapur & Karimnagar" },
          { label: "Spares", value: "Held across the range" },
        ]}
      />

      <section className="bg-paper py-14 md:py-20">
        <div className="shell">
          <ProductFilter products={products} initial={initial} />
        </div>
      </section>

      <section className="border-t border-stone bg-paper py-16 md:py-20">
        <div className="shell">
          <SectionOpener
            eyebrow="Beyond the catalogue"
            title="Some of this is bought as a system, not a part."
            deck="An EC shed is a fan bank, a pad wall, a drinker line, a feed line and a controller sized together. Those are specified against a shed plan."
            align="between"
          >
            <Button
              href="/ec-farm-solutions"
              variant="outline"
              icon={<ArrowUpRight size={15} />}
            >
              EC farm systems
            </Button>
          </SectionOpener>

          <div className="mt-12 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {categoryOrder.map((c, i) => (
              <Reveal key={c} delay={i * 0.03} className="border-t border-stone pt-4">
                <Link
                  href={`/products?category=${c}`}
                  className="group flex items-start justify-between gap-4"
                >
                  <span>
                    <span className="block text-[15px] font-medium text-ink">
                      {categoryMeta[c].label}
                    </span>
                    <span className="mt-1 block text-sm leading-snug text-graphite">
                      {categoryMeta[c].blurb}
                    </span>
                  </span>
                  <ArrowUpRight
                    size={15}
                    className="mt-1 shrink-0 text-graphite/40 transition-colors group-hover:text-red"
                  />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-stone bg-paper py-16">
        <div className="shell flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="label text-graphite">Cannot find it?</p>
            <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-ink">
              The range changes with the trade. Send us the item name and the
              quantity — if we mould it, we will quote it.
            </p>
          </div>
          <a
            href={waLink("Hi, I am looking for a product that is not listed on your website.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ink"
          >
            Ask on WhatsApp <ArrowUpRight size={14} />
          </a>
        </div>
      </section>
    </>
  );
}
