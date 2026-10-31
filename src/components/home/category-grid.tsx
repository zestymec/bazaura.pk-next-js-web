import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/section-heading";
import { getCategories } from "@/services/categories";

export async function CategoryGrid() {
  const categories = await getCategories();

  return (
    <section className="container-page section">
      <SectionHeading title="Shop by Category" subtitle="Find exactly what you're looking for" href="/shop" />
      <ul className="grid grid-cols-3 gap-4 md:grid-cols-6">
        {categories.map((category) => (
          <li key={category.id}>
            <Link href={`/category/${category.slug}`} className="group block text-center">
              <div className="relative mx-auto aspect-square overflow-hidden rounded-full bg-surface-muted ring-1 ring-line transition group-hover:ring-2 group-hover:ring-brand-600">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  sizes="(min-width: 768px) 16vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <p className="mt-3 text-sm font-semibold group-hover:text-brand-700">{category.name}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
