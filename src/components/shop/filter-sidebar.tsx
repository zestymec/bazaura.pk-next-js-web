import Link from "next/link";
import { PRICE_RANGES } from "@/lib/constants";
import { buildHref, type RawSearchParams } from "@/lib/search-params";
import { cn } from "@/lib/utils";
import { getCategories } from "@/services/categories";

interface FilterSidebarProps {
  pathname: string;
  searchParams: RawSearchParams;
  activeCategory?: string;
}

function FilterLink({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      scroll={false}
      className={cn(
        "flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm transition-colors hover:bg-surface-muted",
        active ? "font-semibold text-brand-600" : "text-ink-muted",
      )}
    >
      <span
        className={cn(
          "size-4 shrink-0 rounded-full border",
          active ? "border-[5px] border-brand-500" : "border-line",
        )}
        aria-hidden
      />
      {children}
    </Link>
  );
}

export async function FilterSidebar({ pathname, searchParams, activeCategory }: FilterSidebarProps) {
  const categories = await getCategories();
  const min = searchParams.min;
  const max = searchParams.max;
  const hasFilters = Boolean(min || max || searchParams.sale);

  return (
    <aside className="space-y-8">
      <div>
        <h3 className="mb-3 text-sm font-semibold tracking-wide uppercase">Categories</h3>
        <div className="space-y-0.5">
          <FilterLink href="/shop" active={!activeCategory && pathname === "/shop"}>
            All products
          </FilterLink>
          {categories.map((c) => (
            <FilterLink key={c.id} href={`/category/${c.slug}`} active={activeCategory === c.slug}>
              {c.name}
            </FilterLink>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold tracking-wide uppercase">Price</h3>
        <div className="space-y-0.5">
          {PRICE_RANGES.map((range) => {
            const active = min === String(range.min) && max === (range.max ? String(range.max) : undefined);
            return (
              <FilterLink
                key={range.label}
                active={active}
                href={buildHref(pathname, searchParams, {
                  min: active ? undefined : range.min,
                  max: active ? undefined : range.max,
                  page: undefined,
                })}
              >
                {range.label}
              </FilterLink>
            );
          })}
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold tracking-wide uppercase">Offers</h3>
        <FilterLink
          active={searchParams.sale === "true"}
          href={buildHref(pathname, searchParams, {
            sale: searchParams.sale === "true" ? undefined : "true",
            page: undefined,
          })}
        >
          On sale
        </FilterLink>
      </div>

      {hasFilters && (
        <Link
          href={buildHref(pathname, searchParams, { min: undefined, max: undefined, sale: undefined, page: undefined })}
          className="text-sm font-semibold text-danger hover:underline"
        >
          Clear filters
        </Link>
      )}
    </aside>
  );
}
