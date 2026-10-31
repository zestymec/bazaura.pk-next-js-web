import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const banners = [
  {
    title: "Winter Collection '26",
    subtitle: "Khaddar, karandi & shawls — new arrivals",
    href: "/category/women",
    image: "https://picsum.photos/seed/bz-promo-eid/900/600",
    tone: "from-brand-900/90",
  },
  {
    title: "Gadget Week",
    subtitle: "Up to 40% off audio & wearables",
    href: "/category/electronics",
    image: "https://picsum.photos/seed/bz-promo-tech/900/600",
    tone: "from-ink/90",
  },
];

export function PromoBanners() {
  return (
    <section className="container-page grid gap-4 md:grid-cols-2">
      {banners.map((b) => (
        <Link
          key={b.title}
          href={b.href}
          className="group relative flex aspect-[16/9] items-end overflow-hidden rounded-3xl"
        >
          <Image
            src={b.image}
            alt=""
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className={`absolute inset-0 bg-linear-to-t ${b.tone} to-transparent`} />
          <div className="relative p-6 text-white md:p-8">
            <h3 className="text-2xl font-bold text-white md:text-3xl">{b.title}</h3>
            <p className="mt-1 text-white/80">{b.subtitle}</p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold">
              Shop now <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      ))}
    </section>
  );
}
