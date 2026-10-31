import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "@/types";

export type WishlistItem = Pick<
  Product,
  "id" | "slug" | "name" | "brand" | "price" | "compareAtPrice" | "images" | "rating" | "reviewCount" | "stock" | "categorySlug"
>;

interface WishlistState {
  items: WishlistItem[];
  toggle: (item: WishlistItem) => void;
  remove: (id: string) => void;
  has: (id: string) => boolean;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],
      toggle: (item) =>
        set((state) =>
          state.items.some((i) => i.id === item.id)
            ? { items: state.items.filter((i) => i.id !== item.id) }
            : { items: [...state.items, item] },
        ),
      remove: (id) => set((state) => ({ items: state.items.filter((i) => i.id !== id) })),
      has: (id) => get().items.some((i) => i.id === id),
    }),
    { name: "bazaura-wishlist" },
  ),
);
