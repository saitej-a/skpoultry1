import { drinking } from "./drinking";
import { feeding } from "./feeding";
import { climate } from "./climate";
import { transport } from "./transport";
import { essentials } from "./essentials";
import { ec } from "./ec";
import { categoryOrder, type Product, type ProductCategory } from "./types";

export type { Product, ProductCategory } from "./types";
export { categoryMeta, categoryOrder } from "./types";

export const products: Product[] = [
  ...drinking,
  ...feeding,
  ...climate,
  ...transport,
  ...essentials,
  ...ec,
];

export const productCount = products.length;

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function productsByCategory(category: ProductCategory): Product[] {
  return products.filter((p) => p.category === category);
}

export function countByCategory(): Record<ProductCategory, number> {
  const out = {} as Record<ProductCategory, number>;
  for (const c of categoryOrder) {
    out[c] = products.filter((p) => p.category === c).length;
  }
  return out;
}

/** The product shown as the category's lead image. */
export function leadProduct(category: ProductCategory): Product {
  return productsByCategory(category)[0];
}
