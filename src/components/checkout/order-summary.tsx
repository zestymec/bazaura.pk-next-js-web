"use client";

import Image from "next/image";
import { OrderTotals } from "@/components/cart/order-totals";
import { formatPrice } from "@/lib/utils";
import { calculateShipping, selectSubtotal, useCartStore } from "@/store/cart-store";

export function OrderSummary({ children }: { children?: React.ReactNode }) {
  const items = useCartStore((s) => s.items);
  const subtotal = useCartStore(selectSubtotal);

  return (
    <aside className="h-fit space-y-5 rounded-card border border-line bg-white p-6 lg:sticky lg:top-6">
      <h2 className="text-lg font-semibold">Order summary</h2>
      <ul className="max-h-72 space-y-4 overflow-y-auto">
        {items.map((item) => (
          <li key={item.key} className="flex gap-3">
            <div className="relative aspect-square w-16 shrink-0 overflow-hidden rounded-lg bg-surface-muted">
              <Image src={item.image} alt={item.name} fill sizes="64px" className="object-cover" />
              <span className="absolute top-1 right-1 flex size-5 items-center justify-center rounded-full bg-ink text-[10px] font-bold text-white">
                {item.quantity}
              </span>
            </div>
            <div className="flex-1 text-sm">
              <p className="line-clamp-2 font-medium">{item.name}</p>
              {item.selectedOptions && (
                <p className="text-xs text-ink-muted">{Object.values(item.selectedOptions).join(" · ")}</p>
              )}
            </div>
            <p className="text-sm font-semibold">{formatPrice(item.price * item.quantity)}</p>
          </li>
        ))}
      </ul>
      <div className="border-t border-line pt-5">
        <OrderTotals subtotal={subtotal} shipping={calculateShipping(subtotal)} />
      </div>
      {children}
    </aside>
  );
}
