import { Suspense } from "react";
import { SearchX } from "lucide-react";
import { ProductGrid } from "@/components/product/product-grid";
import { EmptyState } from "@/components/ui/empty-state";
import { parseProductFilters, type RawSearchParams } from "@/lib/search-params";
import { getProducts } from "@/services/products";
import { FilterSidebar } from "./filter-sidebar";
import { Pagination } from "./pagination";
import { SortSelect } from "./sort-select";

interface ProductListingProps {
  pathname: string;
  searchParams: Promise<RawSearchParams>;
  category?: string;
}

/**
 * Shared listing used by /shop, /category/[slug] and /search.
 * Reads searchParams (request-time data), so callers must render it inside <Suspense>.
 */
export async function ProductListing({ pathname, searchParams, category }: ProductListingProps) {
  const raw = await searchParams;
  const filters = parseProductFilters(raw);
  const result = await getProducts({ ...filters, category });

  return (
    <div className="grid gap-10 lg:grid-cols-[240px_1fr]">
      <div className="hidden lg:block">
        <FilterSidebar pathname={pathname} searchParams={raw} activeCategory={category} />
      </div>

      <div>
        <div className="mb-6 flex items-center justify-between gap-4 border-b border-line pb-4">
          <p className="text-sm text-ink-muted">
            <span className="font-semibold text-ink">{result.total}</span>{" "}
            {result.total === 1 ? "product" : "products"}
          </p>
          <Suspense>
            <SortSelect />
          </Suspense>
        </div>

        {result.items.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No products found"
            description="Try adjusting your filters or search for something else."
            action={{ label: "Browse all products", href: "/shop" }}
          />
        ) : (
          <>
            <ProductGrid products={result.items} className="lg:grid-cols-3" />
            <Pagination
              page={result.page}
              totalPages={result.totalPages}
              pathname={pathname}
              searchParams={raw}
            />
          </>
        )}
      </div>
    </div>
  );
}
