import { CategoryGrid } from "@/components/home/category-grid";
import { FeaturesStrip } from "@/components/home/features-strip";
import { Hero } from "@/components/home/hero";
import { NewsletterSection } from "@/components/home/newsletter-section";
import { ProductSection } from "@/components/home/product-section";
import { PromoBanners } from "@/components/home/promo-banners";
import { getFeaturedProducts, getNewArrivals } from "@/services/products";

export default async function HomePage() {
  const [featured, newArrivals] = await Promise.all([getFeaturedProducts(8), getNewArrivals(4)]);

  return (
    <>
      <Hero />
      <FeaturesStrip />
      <CategoryGrid />
      <ProductSection
        title="Trending Now"
        subtitle="Our most-loved picks this week"
        href="/shop?sort=popular"
        products={featured}
      />
      <PromoBanners />
      <ProductSection
        title="New Arrivals"
        subtitle="Fresh drops, just landed"
        href="/shop?sort=newest"
        products={newArrivals}
      />
      <NewsletterSection />
    </>
  );
}
