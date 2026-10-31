import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Truck, Wallet } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

const highlights = [
  { icon: Wallet, label: "Cash on Delivery" },
  { icon: Truck, label: "Delivery all over Pakistan" },
  { icon: BadgeCheck, label: "100% original" },
];

export function Hero() {
  return (
    <section className="container-page pt-6">
      <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-brand-500 via-brand-600 to-brand-800">
        {/* Decorative rings echoing the bag handle in the logo */}
        <div className="pointer-events-none absolute -top-24 -right-24 size-96 rounded-full border-[40px] border-white/10" />
        <div className="pointer-events-none absolute -bottom-32 left-1/3 size-72 rounded-full border-[28px] border-white/5" />

        <div className="relative grid items-center gap-8 px-6 py-12 sm:px-12 md:grid-cols-2 md:py-16 lg:py-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold tracking-wide text-white uppercase ring-1 ring-white/25 backdrop-blur">
              <span className="size-1.5 animate-pulse rounded-full bg-accent-400" />
              11.11 Mega Sale · Up to 60% off
            </span>
            <h1 className="mt-5 text-4xl font-extrabold text-white sm:text-5xl lg:text-6xl">
              Pakistan&apos;s trusted
              <br />
              online <span className="text-accent-400">bazaar</span>.
            </h1>
            <p className="mt-5 max-w-md text-base text-white/85 sm:text-lg">
              Fashion, electronics and home essentials at honest prices — delivered to your doorstep
              from Karachi to Khyber.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/shop" className={buttonVariants({ size: "lg", variant: "white" })}>
                Shop now <ArrowRight className="size-5" />
              </Link>
              <Link
                href="/shop?sale=true"
                className={buttonVariants({
                  size: "lg",
                  variant: "outline",
                  className: "border-white/40 bg-transparent text-white hover:border-white hover:bg-white/10",
                })}
              >
                View deals
              </Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-white/90">
              {highlights.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-1.5">
                  <Icon className="size-4" aria-hidden /> {label}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative hidden aspect-square md:block">
            <div className="absolute inset-6 rotate-3 rounded-[2rem] bg-white/10" />
            <div className="relative h-full overflow-hidden rounded-[2rem] shadow-pop ring-4 ring-white/20">
              <Image
                src="https://picsum.photos/seed/bz-hero-2/900/900"
                alt="BazAura featured collection"
                fill
                priority
                sizes="(min-width: 1280px) 560px, 45vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 rounded-2xl bg-white px-5 py-3 shadow-pop">
              <p className="text-xs text-ink-muted">Starting from</p>
              <p className="font-display text-2xl font-extrabold text-brand-600">Rs 999</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
