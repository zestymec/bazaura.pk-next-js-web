import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductGridSkeleton } from "@/components/product/product-grid";
import { ProductListing } from "@/components/shop/product-listing";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { getCategories, getCategoryBySlug } from "@/services/categories";

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/category/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) return {};
  return {
    title: `${category.name} — Shop Online`,
    description: category.description,
    alternates: { canonical: `/category/${category.slug}` },
  };
}

export default async function CategoryPage({ params, searchParams }: PageProps<"/category/[slug]">) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) notFound();

  return (
    <div className="container-page py-8">
      <Breadcrumbs items={[{ label: "Shop", href: "/shop" }, { label: category.name }]} />
      <div className="mt-4 mb-8">
        <h1 className="text-3xl font-bold">{category.name}</h1>
        <p className="mt-2 text-ink-muted">{category.description}</p>
      </div>
      <Suspense fallback={<ProductGridSkeleton />}>
        <ProductListing
          pathname={`/category/${category.slug}`}
          searchParams={searchParams}
          category={category.slug}
        />
      </Suspense>
    </div>
  );
}
