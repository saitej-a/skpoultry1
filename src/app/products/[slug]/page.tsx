import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";

import Reveal from "@/components/motion/Reveal";
import MaskText from "@/components/motion/MaskText";
import ProductCard from "@/components/products/ProductCard";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { getProduct, products, categoryMeta } from "@/content/products";
import { site, waLink, disputes } from "@/lib/site";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product not found" };

  return {
    title: `${product.name} — specifications`,
    description: `${product.tagline} ${product.specs
      .slice(0, 3)
      .map((s) => `${s.label}: ${s.value}`)
      .join(". ")}.`,
    alternates: { canonical: `/products/${product.slug}` },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = categoryMeta[product.category];
  const related = products
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 4);

  const enquiry = waLink(
    `Hi, I would like a quotation for the ${product.name} (SKPE).\nQuantity: \nLocation: `,
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.tagline,
    category: category.label,
    brand: { "@type": "Brand", name: site.short },
    manufacturer: { "@type": "Organization", name: site.name },
    additionalProperty: product.specs.map((s) => ({
      "@type": "PropertyValue",
      name: s.label,
      value: s.value,
    })),
  };

  return (
    <>
      <section className="bg-ink pb-14 pt-28 text-paper md:pb-20 md:pt-36">
        <div className="shell">
          <Link
            href="/products"
            className="label inline-flex items-center gap-2 text-paper/45 transition-colors hover:text-paper"
          >
            <ArrowLeft size={13} /> All products
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <Reveal y={16}>
                <div className="relative aspect-square overflow-hidden bg-white">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={1080}
                    height={1080}
                    priority
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="absolute inset-x-0 top-0 h-auto w-full"
                  />
                </div>
                <p className="label mt-3 text-paper/35">
                  {category.label} &middot; SKPE
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <p className="label text-red">{category.label}</p>
              <MaskText
                text={product.name}
                as="h1"
                mode="mount"
                delay={0.1}
                className="h2 mt-4 max-w-[18ch] text-paper"
              />
              <Reveal delay={0.25}>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-paper/65 md:text-lg">
                  {product.tagline}
                </p>
              </Reveal>

              <Reveal delay={0.35}>
                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <a
                    href={enquiry}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-solid"
                  >
                    Enquire on WhatsApp <ArrowUpRight size={14} />
                  </a>
                  <Link href="/contact" className="btn btn-ghost-light">
                    Send a form
                  </Link>
                </div>
              </Reveal>

              <Reveal delay={0.42}>
                <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-paper/15 pt-6 sm:grid-cols-3">
                  {product.specs.slice(0, 3).map((s) => (
                    <div key={s.label}>
                      <dt className="label text-paper/40">{s.label}</dt>
                      <dd className="mt-1.5 text-sm text-paper/85">{s.value}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper py-16 md:py-24">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="label text-graphite">The product</p>
            </Reveal>
            <div className="mt-5 space-y-5 body-copy">
              {product.intro.map((para, i) => (
                <Reveal key={i} delay={i * 0.05}>
                  <p>{para}</p>
                </Reveal>
              ))}
            </div>

            <div className="mt-12">
              <p className="label text-graphite">Construction</p>
              <ul className="mt-5 space-y-3">
                {product.features.map((f, i) => (
                  <Reveal key={f} delay={i * 0.03} as="li" className="flex gap-3 border-b border-stone pb-3">
                    <Check size={15} className="mt-1 shrink-0 text-red" strokeWidth={2} />
                    <span className="text-[15px] leading-relaxed text-ink/85">{f}</span>
                  </Reveal>
                ))}
              </ul>
            </div>

            <div className="mt-12">
              <p className="label text-graphite">Where it is used</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {product.applications.map((a) => (
                  <li
                    key={a}
                    className="border border-stone px-3 py-2 text-[13px] text-ink/75"
                  >
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="border border-stone bg-white/40 p-6 md:p-8">
              <div className="flex items-baseline justify-between">
                <p className="label text-graphite">Specification</p>
                <span className="label text-graphite/40">SKPE / {category.short}</span>
              </div>

              <dl className="mt-6 divide-y divide-stone">
                {product.specs.map((s) => (
                  <div
                    key={s.label}
                    className="flex items-baseline justify-between gap-6 py-3"
                  >
                    <dt className="text-[13px] text-graphite">{s.label}</dt>
                    <dd className="text-right text-[14px] font-medium text-ink">
                      {s.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="mt-6 border-t border-stone pt-4 text-[11px] leading-relaxed text-graphite/80">
                {disputes.spec}
              </p>

              <a
                href={enquiry}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ink mt-6 w-full justify-center"
              >
                Request a quotation <ArrowUpRight size={14} />
              </a>
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-stone bg-paper py-16 md:py-20">
          <div className="shell">
            <div className="flex items-end justify-between gap-6">
              <h2 className="h3 text-ink">More in {category.label.toLowerCase()}</h2>
              <Link
                href={`/products?category=${product.category}`}
                className="link-underline text-sm text-graphite hover:text-ink"
              >
                View category
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4 lg:gap-x-6">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="border-t border-stone bg-paper py-16 md:py-20">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="label text-graphite">Enquiry</p>
            <h2 className="h2 mt-4 text-ink">Ask about the {product.name.toLowerCase()}.</h2>
            <p className="deck mt-4">
              Give us the quantity and where it is going. We will confirm price,
              lead time and the nearest depot.
            </p>
            <div className="mt-8 space-y-2 text-sm text-graphite">
              <p>
                <a href={`tel:${site.phones[0].number}`} className="text-ink hover:text-red">
                  {site.phones[0].number}
                </a>{" "}
                &middot; head office
              </p>
              <p>
                <a href={site.emailHref} className="text-ink hover:text-red">
                  {site.email}
                </a>
              </p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <EnquiryForm defaultInterest={product.name} defaultPurpose="Product enquiry" />
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
