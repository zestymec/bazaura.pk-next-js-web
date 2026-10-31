"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { QuantitySelector } from "@/components/product/quantity-selector";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";
import type { CartItem } from "@/types";

export function CartLineItem({ item, onNavigate }: { item: CartItem; onNavigate?: () => void }) {
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);

  return (
    <li className="flex gap-4 py-5">
      <Link
        href={`/product/${item.slug}`}
        onClick={onNavigate}
        className="relative aspect-[4/5] w-20 shrink-0 overflow-hidden rounded-lg bg-surface-muted"
      >
        <Image src={item.image} alt={item.name} fill sizes="80px" className="object-cover" />
      </Link>

      <div className="flex flex-1 flex-col">
        <div className="flex justify-between gap-3">
          <div>
            <Link
              href={`/product/${item.slug}`}
              onClick={onNavigate}
              className="line-clamp-2 text-sm font-medium hover:text-brand-700"
            >
              {item.name}
            </Link>
            {item.selectedOptions && (
              <p className="mt-0.5 text-xs text-ink-muted">
                {Object.entries(item.selectedOptions)
                  .map(([k, v]) => `${k}: ${v}`)
                  .join(" · ")}
              </p>
            )}
          </div>
          <p className="text-sm font-semibold whitespace-nowrap">{formatPrice(item.price * item.quantity)}</p>
        </div>

        <div className="mt-auto flex items-center justify-between pt-3">
          <QuantitySelector
            size="sm"
            value={item.quantity}
            max={item.stock}
            onChange={(q) => updateQuantity(item.key, q)}
          />
          <button
            type="button"
            onClick={() => removeItem(item.key)}
            aria-label={`Remove ${item.name}`}
            className="flex size-8 items-center justify-center rounded-full text-ink-subtle hover:bg-surface-muted hover:text-danger"
          >
            <Trash2 className="size-4" />
          </button>
        </div>
      </div>
    </li>
  );
}
