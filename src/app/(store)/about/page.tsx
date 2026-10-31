import type { Metadata } from "next";
import { FeaturesStrip } from "@/components/home/features-strip";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${siteConfig.name}.pk — ${siteConfig.tagline}.`,
};

const stats = [
  { value: "50K+", label: "Happy customers" },
  { value: "120+", label: "Cities delivered" },
  { value: "2,000+", label: "Products" },
  { value: "4.8★", label: "Average rating" },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-brand-50">
        <div className="container-page max-w-3xl py-20 text-center">
          <p className="text-sm font-semibold tracking-wider text-brand-700 uppercase">Our story</p>
          <h1 className="mt-3 text-4xl font-extrabold md:text-5xl">Shopping made simple, for every Pakistani.</h1>
          <p className="mt-6 text-lg text-ink-muted">
            {siteConfig.name}.pk was founded with one goal: bring quality products at honest prices to
            every doorstep in Pakistan — with the trust of cash on delivery and the ease of hassle-free
            returns.
          </p>
        </div>
      </section>

      <section className="container-page section">
        <dl className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-card border border-line p-6 text-center">
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-3xl font-extrabold text-brand-700">{s.value}</dd>
              <dd className="mt-1 text-sm text-ink-muted">{s.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <FeaturesStrip />
    </>
  );
}
