import { SORT_OPTIONS } from "@/lib/constants";
import type { ProductFilters, SortOption } from "@/types";

export type RawSearchParams = Record<string, string | string[] | undefined>;

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

const toNumber = (v: string | undefined) => {
  if (v === undefined || v === "") return undefined;
  const n = Number(v);
  return Number.isFinite(n) && n >= 0 ? n : undefined;
};

/** Parses untrusted URL search params into typed, validated product filters. */
export function parseProductFilters(params: RawSearchParams): ProductFilters {
  const sort = first(params.sort) as SortOption | undefined;
  const page = toNumber(first(params.page));

  return {
    q: first(params.q)?.trim() || undefined,
    sort: SORT_OPTIONS.some((o) => o.value === sort) ? sort : undefined,
    minPrice: toNumber(first(params.min)),
    maxPrice: toNumber(first(params.max)),
    sale: first(params.sale) === "true" || undefined,
    page: page && page >= 1 ? Math.floor(page) : 1,
  };
}

/** Builds a URL with the given params merged into the current ones (undefined removes a key). */
export function buildHref(
  pathname: string,
  current: RawSearchParams,
  updates: Record<string, string | number | undefined>,
) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(current)) {
    const v = first(value);
    if (v !== undefined) params.set(key, v);
  }
  for (const [key, value] of Object.entries(updates)) {
    if (value === undefined || value === "") params.delete(key);
    else params.set(key, String(value));
  }
  const qs = params.toString();
  return qs ? `${pathname}?${qs}` : pathname;
}
