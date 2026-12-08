import Image from "next/image";
import Link from "next/link";
import { categoryMeta, type Product } from "@/content/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group block focus-visible:outline-none"
    >
      <div className="relative aspect-[1/0.87] overflow-hidden bg-white">
        <Image
          src={product.image}
          alt={product.name}
          width={1080}
          height={1080}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="absolute inset-x-0 top-0 h-auto w-full transition-transform duration-[900ms] ease-editorial group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/[0.03]" />
      </div>

      <div className="mt-4 flex items-start justify-between gap-3 border-t border-stone pt-3">
        <div>
          <h3 className="text-[15px] font-medium leading-snug tracking-tight text-ink">
            {product.name}
          </h3>
          <p className="label mt-1.5 text-graphite/70">
            {categoryMeta[product.category].label}
          </p>
        </div>
        <span className="mt-1 text-graphite/40 transition-colors group-hover:text-red">
          &rarr;
        </span>
      </div>
      <span className="mt-2 block h-[1px] w-0 bg-red transition-all duration-500 ease-editorial group-hover:w-full" />
      <span className="sr-only">View specifications</span>
    </Link>
  );
}
