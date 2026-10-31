import { siteConfig } from "@/config/site";
import { formatPrice } from "@/lib/utils";

const messages = [
  `Free delivery on orders above ${formatPrice(siteConfig.shipping.freeShippingThreshold)}`,
  "Cash on Delivery available nationwide",
  "7-day easy returns & exchange",
  "100% original products",
];

export function AnnouncementBar() {
  // Duplicated once so the marquee loops seamlessly
  const loop = [...messages, ...messages];

  return (
    <div className="overflow-hidden bg-brand-950 py-2 text-xs font-medium text-brand-50">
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
