import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { policies } from "@/data/policies";
import { getCategories } from "@/services/categories";
import { getAllProductSlugs } from "@/services/products";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [categories, productSlugs] = await Promise.all([getCategories(), getAllProductSlugs()]);
  const url = (path: string) => `${siteConfig.url}${path}`;

  const staticPages = ["", "/shop", "/about", "/contact", "/faq", "/track-order"].map((path) => ({
    url: url(path),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  return [
    ...staticPages,
    ...categories.map((c) => ({ url: url(`/category/${c.slug}`), changeFrequency: "daily" as const, priority: 0.8 })),
    ...productSlugs.map((slug) => ({ url: url(`/product/${slug}`), changeFrequency: "daily" as const, priority: 0.9 })),
    ...policies.map((p) => ({ url: url(`/policies/${p.slug}`), changeFrequency: "yearly" as const, priority: 0.3 })),
  ];
}
