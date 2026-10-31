import { cacheLife, cacheTag } from "next/cache";
import { products } from "@/data/products";
import { api, ApiError, USE_MOCK_API } from "@/lib/api-client";
import { PRODUCTS_PER_PAGE } from "@/lib/constants";
import type { PaginatedResult, Product, ProductFilters } from "@/types";

/**
 * Product data access layer.
 * Mock data until the FastAPI backend is live — each function documents its endpoint.
 * Pages and components only talk to these functions, never to the API directly.
 */

export async function getProducts(
  filters: ProductFilters = {},
): Promise<PaginatedResult<Product>> {
  "use cache";
  cacheLife("hours");
  cacheTag("products");

  // GET /products?category=&q=&sort=&min_price=&max_price=&on_sale=&page=&page_size=
  if (!USE_MOCK_API) {
    return api.get<PaginatedResult<Product>>("/products", {
      query: {
        category: filters.category,
        q: filters.q,
        sort: filters.sort,
        min_price: filters.minPrice,
        max_price: filters.maxPrice,
        on_sale: filters.sale,
        page: filters.page,
        page_size: PRODUCTS_PER_PAGE,
      },
    });
  }

  const { category, q, sort = "featured", minPrice, maxPrice, sale, page = 1 } = filters;

  let result = [...products];

  if (category) result = result.filter((p) => p.categorySlug === category);
  if (sale) result = result.filter((p) => p.compareAtPrice && p.compareAtPrice > p.price);
  if (minPrice !== undefined) result = result.filter((p) => p.price >= minPrice);
  if (maxPrice !== undefined) result = result.filter((p) => p.price <= maxPrice);
  if (q) {
    const term = q.toLowerCase();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.brand.toLowerCase().includes(term) ||
        p.tags.some((t) => t.includes(term)),
    );
  }

  switch (sort) {
    case "newest":
      result.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      break;
    case "price-asc":
      result.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      result.sort((a, b) => b.price - a.price);
      break;
    case "popular":
      result.sort((a, b) => b.reviewCount - a.reviewCount);
      break;
    default:
      result.sort((a, b) => Number(!!b.isFeatured) - Number(!!a.isFeatured));
  }

  const total = result.length;
  const totalPages = Math.max(1, Math.ceil(total / PRODUCTS_PER_PAGE));
  const start = (page - 1) * PRODUCTS_PER_PAGE;

  return {
    items: result.slice(start, start + PRODUCTS_PER_PAGE),
    total,
    page,
    pageSize: PRODUCTS_PER_PAGE,
    totalPages,
  };
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("products", `product:${slug}`);

  // GET /products/{slug}
  if (!USE_MOCK_API) {
    try {
      return await api.get<Product>(`/products/${slug}`);
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) return null;
      throw error;
    }
  }

  return products.find((p) => p.slug === slug) ?? null;
}

export async function getFeaturedProducts(limit = 8): Promise<Product[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("products");

  // GET /products/featured?limit=
  if (!USE_MOCK_API) return api.get<Product[]>("/products/featured", { query: { limit } });

  return products.filter((p) => p.isFeatured).slice(0, limit);
}

export async function getNewArrivals(limit = 8): Promise<Product[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("products");

  // GET /products/new-arrivals?limit=
  if (!USE_MOCK_API) return api.get<Product[]>("/products/new-arrivals", { query: { limit } });

  return [...products].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, limit);
}

export async function getRelatedProducts(product: Product, limit = 4): Promise<Product[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("products");

  // GET /products/{slug}/related?limit=
  if (!USE_MOCK_API) return api.get<Product[]>(`/products/${product.slug}/related`, { query: { limit } });

  return products
    .filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, limit);
}

export async function getAllProductSlugs(): Promise<string[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("products");

  // GET /products/slugs  (used for generateStaticParams + sitemap)
  if (!USE_MOCK_API) return api.get<string[]>("/products/slugs");

  return products.map((p) => p.slug);
}
