import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { buildHref, type RawSearchParams } from "@/lib/search-params";
import { cn } from "@/lib/utils";

interface PaginationProps {
  page: number;
  totalPages: number;
  pathname: string;
  searchParams: RawSearchParams;
}

export function Pagination({ page, totalPages, pathname, searchParams }: PaginationProps) {
  if (totalPages <= 1) return null;

  const href = (p: number) => buildHref(pathname, searchParams, { page: p === 1 ? undefined : p });
  const pageBtn = "flex size-10 items-center justify-center rounded-full text-sm font-medium transition-colors";

  return (
    <nav aria-label="Pagination" className="mt-12 flex items-center justify-center gap-1.5">
      {page > 1 && (
        <Link href={href(page - 1)} aria-label="Previous page" className={cn(pageBtn, "hover:bg-surface-muted")}>
          <ChevronLeft className="size-4" />
        </Link>
      )}
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
        <Link
          key={p}
          href={href(p)}
          aria-current={p === page ? "page" : undefined}
          className={cn(pageBtn, p === page ? "bg-ink text-white" : "hover:bg-surface-muted")}
        >
          {p}
        </Link>
      ))}
      {page < totalPages && (
        <Link href={href(page + 1)} aria-label="Next page" className={cn(pageBtn, "hover:bg-surface-muted")}>
          <ChevronRight className="size-4" />
        </Link>
      )}
    </nav>
  );
}
