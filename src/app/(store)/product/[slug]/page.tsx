import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { ProductSection } from "@/components/home/product-section";
import { AddToCart } from "@/components/product/add-to-cart";
import { ProductGallery } from "@/components/product/product-gallery";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Price } from "@/components/ui/price";
import { Rating } from "@/components/ui/rating";
import { siteConfig } from "@/config/site";
import { absoluteUrl, formatPrice } from "@/lib/utils";
import { getCategoryBySlug } from "@/services/categories";
import { getAllProductSlugs, getProductBySlug, getRelatedProducts } from "@/services/products";

export async function generateStaticParams() {
  const slugs = await getAllProductSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/product/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: {
      title: product.name,
      description: product.description,
      images: [{ url: product.images[0] }],
    },
  };
}

export default async function ProductPage({ params }: PageProps<"/product/[slug]">) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const [category, related] = await Promise.all([
    getCategoryBySlug(product.categorySlug),
    getRelatedProducts(product),
  ]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.images,
    description: product.description,
    brand: { "@type": "Brand", name: product.brand },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    },
    offers: {
      "@type": "Offer",
      url: absoluteUrl(`/product/${product.slug}`),
      priceCurrency: "PKR",
      price: product.price,
      availability:
        product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <div className="container-page py-8">
        <Breadcrumbs
          items={[
            { label: "Shop", href: "/shop" },
            ...(category ? [{ label: category.name, href: `/category/${category.slug}` }] : []),
            { label: product.name },
          ]}
        />

        <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <ProductGallery images={product.images} name={product.name} />

          <div>
            <p className="text-sm font-semibold tracking-wide text-brand-700 uppercase">{product.brand}</p>
            <h1 className="mt-2 text-2xl font-bold md:text-3xl">{product.name}</h1>
            <Rating value={product.rating} count={product.reviewCount} size="md" className="mt-3" />
            <Price
              price={product.price}
              compareAtPrice={product.compareAtPrice}
              size="lg"
              showDiscount
              className="mt-5"
            />
            <p className="mt-1 text-xs text-ink-muted">Inclusive of all taxes</p>

            <p className="mt-6 leading-7 text-ink-muted">{product.description}</p>

            <div className="mt-8 border-t border-line pt-8">
              <AddToCart product={product} />
            </div>

            <ul className="mt-8 grid gap-3 rounded-card bg-surface-muted p-5 text-sm sm:grid-cols-3">
              <li className="flex items-center gap-2.5">
                <Truck className="size-5 text-brand-700" />
                Free delivery over {formatPrice(siteConfig.shipping.freeShippingThreshold)}
              </li>
              <li className="flex items-center gap-2.5">
                <RotateCcw className="size-5 text-brand-700" />
                7-day easy returns
              </li>
              <li className="flex items-center gap-2.5">
                <ShieldCheck className="size-5 text-brand-700" />
                Cash on delivery
              </li>
            </ul>
          </div>
        </div>
      </div>

      <ProductSection title="You may also like" products={related} />
    </>
  );
}
