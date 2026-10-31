import { siteConfig } from "@/config/site";
import { formatPrice } from "@/lib/utils";

interface OrderTotalsProps {
  subtotal: number;
  shipping: number;
}

export function OrderTotals({ subtotal, shipping }: OrderTotalsProps) {
  const remaining = siteConfig.shipping.freeShippingThreshold - subtotal;
  const progress = Math.min(100, (subtotal / siteConfig.shipping.freeShippingThreshold) * 100);

  return (
    <div className="space-y-4">
      <div>
        <p className="mb-2 text-sm">
          {remaining > 0 ? (
            <>
              Add <span className="font-semibold">{formatPrice(remaining)}</span> more for{" "}
              <span className="font-semibold text-brand-700">free delivery</span>
            </>
          ) : (
            <span className="font-semibold text-brand-700">🎉 You&apos;ve unlocked free delivery!</span>
          )}
        </p>
        <div className="h-1.5 overflow-hidden rounded-full bg-line">
          <div className="h-full rounded-full bg-brand-600 transition-all" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <dl className="space-y-2 text-sm">
        <div className="flex justify-between">
          <dt className="text-ink-muted">Subtotal</dt>
          <dd className="font-medium">{formatPrice(subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-ink-muted">Delivery</dt>
          <dd className="font-medium">{shipping === 0 ? "Free" : formatPrice(shipping)}</dd>
        </div>
        <div className="flex justify-between border-t border-line pt-3 text-base">
          <dt className="font-semibold">Total</dt>
          <dd className="font-bold">{formatPrice(subtotal + shipping)}</dd>
        </div>
      </dl>
    </div>
  );
}
