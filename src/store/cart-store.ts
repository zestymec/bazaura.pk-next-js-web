import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem } from "@/types";

export { calculateShipping } from "@/lib/pricing";

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  addItem: (item: Omit<CartItem, "key">) => void;
  removeItem: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
}

export const buildCartKey = (productId: string, options?: Record<string, string>) =>
  [productId, ...Object.entries(options ?? {}).map(([k, v]) => `${k}:${v}`)].join("|");

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      isOpen: false,

      addItem: (item) =>
        set((state) => {
          const key = buildCartKey(item.productId, item.selectedOptions);
          const existing = state.items.find((i) => i.key === key);
          if (existing) {
            return {
              isOpen: true,
              items: state.items.map((i) =>
                i.key === key
                  ? { ...i, quantity: Math.min(i.quantity + item.quantity, i.stock) }
                  : i,
              ),
            };
          }
          return { isOpen: true, items: [...state.items, { ...item, key }] };
        }),

      removeItem: (key) => set((state) => ({ items: state.items.filter((i) => i.key !== key) })),

      updateQuantity: (key, quantity) =>
        set((state) => ({
          items: state.items
            .map((i) => (i.key === key ? { ...i, quantity: Math.min(quantity, i.stock) } : i))
            .filter((i) => i.quantity > 0),
        })),

      clearCart: () => set({ items: [] }),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
    }),
    {
      name: "bazaura-cart",
      partialize: (state) => ({ items: state.items }),
    },
  ),
);

/* ---------- Derived selectors ---------- */

export const selectItemCount = (s: CartState) => s.items.reduce((sum, i) => sum + i.quantity, 0);

export const selectSubtotal = (s: CartState) =>
  s.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
