import { siteConfig } from "@/config/site";
import { formatPrice } from "@/lib/utils";

const messages = [
  `Free delivery on orders above ${formatPrice(siteConfig.shipping.freeShippingThreshold)}`,
  "11.11 Mega Sale is live — up to 60% off",
  "Cash on Delivery all over Pakistan",
  "7-day easy returns & exchange",
  "100% original products",
  "Pay with JazzCash & Easypaisa",
];

export function AnnouncementBar() {
  // Duplicated once so the marquee loops seamlessly
  const loop = [...messages, ...messages];

  return (
    <div className="overflow-hidden bg-ink py-2 text-xs font-medium text-white/85">
      <div className="flex w-max animate-marquee gap-12 hover:[animation-play-state:paused]">
        {loop.map((msg, i) => (
          <span key={i} className="flex items-center gap-12 whitespace-nowrap" aria-hidden={i >= messages.length}>
            {msg}
            <span className="text-brand-400">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
