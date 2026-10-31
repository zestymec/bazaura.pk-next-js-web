"use client";

import Link from "next/link";
import { ShieldCheck, ShoppingBag } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { useMounted } from "@/hooks/use-mounted";
import { calculateShipping, selectSubtotal, useCartStore } from "@/store/cart-store";
import { CartLineItem } from "./cart-line-item";
import { OrderTotals } from "./order-totals";

export function CartView() {
  const mounted = useMounted();
  const items = useCartStore((s) => s.items);
  const subtotal = useCartStore(selectSubtotal);
  const clearCart = useCartStore((s) => s.clearCart);

  if (!mounted) return <Skeleton className="h-64 w-full rounded-card" />;

  if (items.length === 0) {
    return (
      <EmptyState
        icon={ShoppingBag}
        title="Your cart is empty"
        description="Looks like you haven't added anything yet."
        action={{ label: "Continue shopping", href: "/shop" }}
      />
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
      <div>
        <ul className="divide-y divide-line border-y border-line">
          {items.map((item) => (
            <CartLineItem key={item.key} item={item} />
          ))}
        </ul>
        <div className="mt-4 flex justify-between">
          <Link href="/shop" className="text-sm font-semibold text-brand-700 hover:underline">
            ← Continue shopping
          </Link>
          <button type="button" onClick={clearCart} className="text-sm text-ink-muted hover:text-danger">
            Clear cart
          </button>
        </div>
      </div>

      <aside className="h-fit space-y-5 rounded-card border border-line p-6 lg:sticky lg:top-36">
        <h2 className="text-lg font-semibold">Order Summary</h2>
        <OrderTotals subtotal={subtotal} shipping={calculateShipping(subtotal)} />
        <Link href="/checkout" className={buttonVariants({ size: "lg", className: "w-full" })}>
          Proceed to checkout
        </Link>
        <p className="flex items-center justify-center gap-2 text-xs text-ink-muted">
          <ShieldCheck className="size-4" /> Secure checkout · COD available
        </p>
      </aside>
    </div>
  );
}
