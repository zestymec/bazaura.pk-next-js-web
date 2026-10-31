import { ProductGrid } from "@/components/product/product-grid";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Product } from "@/types";

interface ProductSectionProps {
  title: string;
  subtitle?: string;
  href?: string;
  products: Product[];
}

export function ProductSection({ title, subtitle, href, products }: ProductSectionProps) {
  if (products.length === 0) return null;

  return (
    <section className="container-page section">
      <SectionHeading title={title} subtitle={subtitle} href={href} />
      <ProductGrid products={products} />
    </section>
  );
}
