import { cacheLife, cacheTag } from "next/cache";
import { categories } from "@/data/categories";
import { api, ApiError, USE_MOCK_API } from "@/lib/api-client";
import type { Category } from "@/types";

export async function getCategories(): Promise<Category[]> {
  "use cache";
  cacheLife("days");
  cacheTag("categories");

  // GET /categories
  if (!USE_MOCK_API) return api.get<Category[]>("/categories");

  return categories;
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  "use cache";
  cacheLife("days");
  cacheTag("categories", `category:${slug}`);

  // GET /categories/{slug}
  if (!USE_MOCK_API) {
    try {
      return await api.get<Category>(`/categories/${slug}`);
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) return null;
      throw error;
    }
  }

  return categories.find((c) => c.slug === slug) ?? null;
}
