import { Suspense } from "react";
import type { Metadata } from "next";
import { ProductGridSkeleton } from "@/components/product/product-grid";
import { ProductListing } from "@/components/shop/product-listing";

export const metadata: Metadata = {
  title: "Search",
  robots: { index: false },
};

async function SearchHeading({ searchParams }: Pick<PageProps<"/search">, "searchParams">) {
  const { q } = await searchParams;
  const term = Array.isArray(q) ? q[0] : q;
  return (
    <h1 className="mb-8 text-2xl font-bold md:text-3xl">
      {term ? (
        <>
          Results for <span className="text-brand-700">&ldquo;{term}&rdquo;</span>
        </>
      ) : (
        "Search products"
      )}
    </h1>
  );
}

export default function SearchPage({ searchParams }: PageProps<"/search">) {
  return (
    <div className="container-page py-8">
      <Suspense fallback={<h1 className="mb-8 text-2xl font-bold md:text-3xl">Searching…</h1>}>
        <SearchHeading searchParams={searchParams} />
      </Suspense>
      <Suspense fallback={<ProductGridSkeleton />}>
        <ProductListing pathname="/search" searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
