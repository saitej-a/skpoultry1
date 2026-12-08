import Image from "next/image";
import Link from "next/link";
import { products } from "@/content/products";

export default function ProductRibbon() {
  const loop = [...products, ...products];

  return (
    <div
      className="marquee relative overflow-hidden border-y border-paper/10 bg-ink/30 py-3.5 backdrop-blur-[2px]"
      aria-label="Product range"
    >
      <div className="marquee-track gap-3 md:gap-4">
        {loop.map((product, i) => {
          const duplicate = i >= products.length;
          return (
            <Link
              key={`${product.slug}-${i}`}
              href={`/products/${product.slug}`}
              aria-label={product.name}
              aria-hidden={duplicate}
              tabIndex={duplicate ? -1 : 0}
              className="group relative block h-16 w-[88px] shrink-0 overflow-hidden bg-white/90 transition-colors duration-300 hover:bg-white md:h-[76px] md:w-[104px]"
            >
              <Image
                src={product.image}
                alt=""
                width={1080}
                height={1080}
                sizes="104px"
                className="absolute inset-x-0 top-0 h-auto w-full opacity-85 transition-opacity duration-300 group-hover:opacity-100"
              />
            </Link>
          );
        })}
      </div>

      <div className="pointer-events-none absolute inset-y-0 left-0 w-14 bg-gradient-to-r from-ink/80 to-transparent md:w-24" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-14 bg-gradient-to-l from-ink/80 to-transparent md:w-24" />
    </div>
  );
}
