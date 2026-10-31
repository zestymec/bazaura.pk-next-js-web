"use client";

import { Heart } from "lucide-react";
import { useMounted } from "@/hooks/use-mounted";
import { cn } from "@/lib/utils";
import { useWishlistStore, type WishlistItem } from "@/store/wishlist-store";

interface WishlistButtonProps {
  product: WishlistItem;
  className?: string;
  withLabel?: boolean;
}

export function WishlistButton({ product, className, withLabel }: WishlistButtonProps) {
  const mounted = useMounted();
  const toggle = useWishlistStore((s) => s.toggle);
  const saved = useWishlistStore((s) => s.items.some((i) => i.id === product.id)) && mounted;

  return (
    <button
      type="button"
      aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
      aria-pressed={saved}
      onClick={(e) => {
        e.preventDefault();
        // Persist only the fields the wishlist page needs
        const { id, slug, name, brand, price, compareAtPrice, images, rating, reviewCount, stock, categorySlug } = product;
        toggle({ id, slug, name, brand, price, compareAtPrice, images, rating, reviewCount, stock, categorySlug });
      }}
      className={cn(
        "flex items-center justify-center gap-2 transition-colors",
        withLabel
          ? "h-13 rounded-full border border-line px-6 font-semibold hover:border-ink"
          : "size-9 rounded-full bg-white/90 shadow-sm backdrop-blur hover:bg-white",
        className,
      )}
    >
      <Heart className={cn("size-4.5", saved ? "fill-danger text-danger" : "text-ink")} />
      {withLabel && (saved ? "Saved" : "Wishlist")}
    </button>
  );
}
