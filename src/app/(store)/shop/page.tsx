import { Suspense } from "react";
import type { Metadata } from "next";
import { ProductGridSkeleton } from "@/components/product/product-grid";
import { ProductListing } from "@/components/shop/product-listing";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";

export const metadata: Metadata = {
  title: "Shop All Products",
  description: "Browse the full BazAura catalogue — fashion, electronics, home, beauty and more.",
};

export default function ShopPage({ searchParams }: PageProps<"/shop">) {
  return (
    <div className="container-page py-8">
      <Breadcrumbs items={[{ label: "Shop" }]} />
      <h1 className="mt-4 mb-8 text-3xl font-bold">All Products</h1>
      <Suspense fallback={<ProductGridSkeleton />}>
        <ProductListing pathname="/shop" searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
