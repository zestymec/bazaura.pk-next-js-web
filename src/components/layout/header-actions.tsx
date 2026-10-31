"use client";

import Link from "next/link";
import { Heart, ShoppingBag, User } from "lucide-react";
import { useMounted } from "@/hooks/use-mounted";
import { selectItemCount, useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";

function CountBadge({ count }: { count: number }) {
  if (count <= 0) return null;
  return (
    <span className="absolute -top-0.5 -right-0.5 flex size-4.5 items-center justify-center rounded-full bg-brand-600 text-[10px] font-bold text-white">
      {count > 99 ? "99+" : count}
    </span>
  );
}

const iconBtn =
  "relative flex size-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-surface-muted";

export function HeaderActions() {
  const mounted = useMounted();
  const cartCount = useCartStore(selectItemCount);
  const openCart = useCartStore((s) => s.openCart);
  const wishlistCount = useWishlistStore((s) => s.items.length);

  return (
    <div className="flex items-center gap-1">
      <Link href="/account" aria-label="My account" className={`${iconBtn} hidden sm:flex`}>
        <User className="size-5.5" />
      </Link>
      <Link href="/wishlist" aria-label="Wishlist" className={iconBtn}>
        <Heart className="size-5.5" />
        {mounted && <CountBadge count={wishlistCount} />}
      </Link>
      <button type="button" aria-label="Open cart" onClick={openCart} className={iconBtn}>
        <ShoppingBag className="size-5.5" />
        {mounted && <CountBadge count={cartCount} />}
      </button>
    </div>
  );
}
