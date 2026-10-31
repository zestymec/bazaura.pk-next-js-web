"use client";

import Link from "next/link";
import { ShoppingBag, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { useLockBodyScroll } from "@/hooks/use-lock-body-scroll";
import { calculateShipping, selectSubtotal, useCartStore } from "@/store/cart-store";
import { CartLineItem } from "./cart-line-item";
import { OrderTotals } from "./order-totals";

export function CartDrawer() {
  const isOpen = useCartStore((s) => s.isOpen);
  const close = useCartStore((s) => s.closeCart);
  const items = useCartStore((s) => s.items);
  const subtotal = useCartStore(selectSubtotal);
  useLockBodyScroll(isOpen);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <div className="absolute inset-0 animate-fade-in bg-ink/50" onClick={close} />
      <aside className="absolute inset-y-0 right-0 flex w-full max-w-md animate-slide-in-right flex-col bg-white shadow-pop">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="text-lg font-semibold">Your Cart ({items.length})</h2>
          <button
            type="button"
            aria-label="Close cart"
            onClick={close}
            className="flex size-9 items-center justify-center rounded-full hover:bg-surface-muted"
          >
            <X className="size-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
            <ShoppingBag className="size-12 text-ink-subtle" />
            <p className="font-medium">Your cart is empty</p>
            <Link href="/shop" onClick={close} className={buttonVariants()}>
              Start shopping
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-line overflow-y-auto px-5">
              {items.map((item) => (
                <CartLineItem key={item.key} item={item} onNavigate={close} />
              ))}
            </ul>
            <div className="space-y-4 border-t border-line p-5">
              <OrderTotals subtotal={subtotal} shipping={calculateShipping(subtotal)} />
              <div className="grid grid-cols-2 gap-3">
                <Link href="/cart" onClick={close} className={buttonVariants({ variant: "outline" })}>
                  View cart
                </Link>
                <Link href="/checkout" onClick={close} className={buttonVariants()}>
                  Checkout
                </Link>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
