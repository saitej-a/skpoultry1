import type { MetadataRoute } from "next";
import { products } from "@/content/products";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://saikrishnapoultry.co.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/products",
    "/ec-farm-solutions",
    "/manufacturing",
    "/media",
    "/dealers",
    "/contact",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const productRoutes = products.map((p) => ({
    url: `${base}/products/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...productRoutes];
}
