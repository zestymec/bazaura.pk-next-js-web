import { BadgeCheck, RotateCcw, Truck, Wallet } from "lucide-react";

const features = [
  { icon: Truck, title: "Nationwide Delivery", text: "2–5 working days" },
  { icon: Wallet, title: "Cash on Delivery", text: "Pay at your doorstep" },
  { icon: RotateCcw, title: "Easy Returns", text: "7-day hassle-free policy" },
  { icon: BadgeCheck, title: "100% Original", text: "Authentic brands only" },
];

export function FeaturesStrip() {
  return (
    <section className="container-page py-10">
      <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {features.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex items-center gap-3 rounded-card border border-line p-4">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700">
              <Icon className="size-5" aria-hidden />
            </span>
            <div>
              <p className="text-sm font-semibold">{title}</p>
              <p className="text-xs text-ink-muted">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
