import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="container-page pt-6">
      <div className="relative overflow-hidden rounded-3xl bg-brand-950">
        <Image
          src="https://picsum.photos/seed/bz-hero/1600/800"
          alt=""
          fill
          priority
          sizes="(min-width: 1280px) 1280px, 100vw"
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-linear-to-r from-brand-950 via-brand-950/80 to-transparent" />

        <div className="relative max-w-xl px-6 py-16 sm:px-12 md:py-24 lg:py-32">
          <span className="inline-flex rounded-full bg-accent-500 px-3 py-1 text-xs font-bold text-ink uppercase">
            Winter Sale · Up to 50% off
          </span>
          <h1 className="mt-5 text-4xl font-extrabold text-white sm:text-5xl lg:text-6xl">
            Style that speaks. Prices that smile.
          </h1>
          <p className="mt-5 max-w-md text-base text-brand-100/80 sm:text-lg">
            Discover fashion, electronics and home essentials — delivered to your doorstep anywhere
            in Pakistan.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/shop" className={buttonVariants({ size: "lg", variant: "accent" })}>
              Shop now <ArrowRight className="size-5" />
            </Link>
            <Link
              href="/shop?sale=true"
              className={buttonVariants({
                size: "lg",
                variant: "outline",
                className: "border-white/30 bg-transparent text-white hover:border-white hover:bg-white/10",
              })}
            >
              View deals
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
