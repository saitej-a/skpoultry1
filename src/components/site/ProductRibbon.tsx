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
      <div className="marquee-track gap-3 md:gap-3.5">
        {loop.map((product, i) => {
          const duplicate = i >= products.length;
          return (
            <Link
              key={`${product.slug}-${i}`}
              href={`/products/${product.slug}`}
              aria-label={product.name}
              aria-hidden={duplicate}
              tabIndex={duplicate ? -1 : 0}
              className="group block w-[102px] shrink-0 overflow-hidden bg-white/90 transition-colors duration-300 hover:bg-white md:w-[120px]"
            >
              <span className="relative block h-[68px] overflow-hidden bg-white md:h-[82px]">
                <Image
                  src={product.image}
                  alt=""
                  fill
                  sizes="120px"
                  className="object-cover opacity-90 transition-[transform,opacity] duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.12] group-hover:opacity-100 group-focus-visible:scale-[1.12] group-focus-visible:opacity-100"
                />
              </span>
              <span className="block truncate px-1.5 py-[5px] text-[9.5px] font-medium uppercase leading-none tracking-[0.08em] text-ink/80 transition-colors duration-300 group-hover:text-ink md:px-2 md:py-1.5 md:text-[10px]">
                {product.name}
              </span>
            </Link>
          );
        })}
      </div>

      <div className="pointer-events-none absolute inset-y-0 left-0 w-14 bg-gradient-to-r from-ink/80 to-transparent md:w-24" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-14 bg-gradient-to-l from-ink/80 to-transparent md:w-24" />
    </div>
  );
}
