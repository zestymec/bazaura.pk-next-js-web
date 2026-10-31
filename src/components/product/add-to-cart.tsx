"use client";

import { useState } from "react";
import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";
import type { Product } from "@/types";
import { QuantitySelector } from "./quantity-selector";
import { WishlistButton } from "./wishlist-button";

export function AddToCart({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);
  const [quantity, setQuantity] = useState(1);
  const [selected, setSelected] = useState<Record<string, string>>({});
  const [showError, setShowError] = useState(false);

  const soldOut = product.stock <= 0;
  const missingOption = product.options?.find((o) => !selected[o.name]);

  function handleAdd() {
    if (missingOption) {
      setShowError(true);
      return;
    }
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0],
      price: product.price,
      quantity,
      stock: product.stock,
      selectedOptions: product.options ? selected : undefined,
    });
  }

  return (
    <div className="space-y-6">
      {product.options?.map((option) => (
        <fieldset key={option.name}>
          <legend className="mb-3 text-sm font-semibold">
            {option.name}
            {selected[option.name] && (
              <span className="ml-2 font-normal text-ink-muted">{selected[option.name]}</span>
            )}
          </legend>
          <div className="flex flex-wrap gap-2">
            {option.values.map((value) => {
              const active = selected[option.name] === value;
              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setSelected((s) => ({ ...s, [option.name]: value }));
                    setShowError(false);
                  }}
                  className={cn(
                    "h-11 min-w-12 rounded-full border px-4 text-sm font-medium transition-colors",
                    active ? "border-ink bg-ink text-white" : "border-line hover:border-ink",
                  )}
                >
                  {value}
                </button>
              );
            })}
          </div>
        </fieldset>
      ))}

      {showError && missingOption && (
        <p className="text-sm text-danger">Please select a {missingOption.name.toLowerCase()}.</p>
      )}

      <div className="flex flex-wrap items-center gap-3">
        {!soldOut && (
          <QuantitySelector value={quantity} onChange={setQuantity} max={product.stock} />
        )}
        <Button size="lg" className="min-w-48 flex-1" disabled={soldOut} onClick={handleAdd}>
          <ShoppingBag className="size-5" />
          {soldOut ? "Out of stock" : "Add to cart"}
        </Button>
        <WishlistButton product={product} withLabel />
      </div>

      {!soldOut && product.stock <= 10 && (
        <p className="text-sm font-medium text-accent-600">Hurry! Only {product.stock} left in stock.</p>
      )}
    </div>
  );
}
