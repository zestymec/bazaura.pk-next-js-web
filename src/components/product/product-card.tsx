import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Price } from "@/components/ui/price";
import { Rating } from "@/components/ui/rating";
import { discountPercent } from "@/lib/utils";
import type { Product } from "@/types";
import { WishlistButton } from "./wishlist-button";

type CardProduct = Pick<
  Product,
  "id" | "slug" | "name" | "brand" | "price" | "compareAtPrice" | "images" | "rating" | "reviewCount" | "stock" | "categorySlug"
> & { isNew?: boolean };

export function ProductCard({ product, priority }: { product: CardProduct; priority?: boolean }) {
  const discount = discountPercent(product.price, product.compareAtPrice);
  const soldOut = product.stock <= 0;

  return (
    <article className="group relative flex flex-col">
      <Link
        href={`/product/${product.slug}`}
        className="relative block aspect-[4/5] overflow-hidden rounded-card bg-surface-muted"
      >
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          priority={priority}
          sizes="(min-width: 1280px) 300px, (min-width: 768px) 33vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.images[1] && (
          <Image
            src={product.images[1]}
            alt=""
            fill
            sizes="(min-width: 1280px) 300px, (min-width: 768px) 33vw, 50vw"
            className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        )}

        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {soldOut && <Badge tone="neutral">Sold out</Badge>}
          {!soldOut && discount > 0 && <Badge tone="sale">-{discount}%</Badge>}
          {!soldOut && product.isNew && <Badge tone="brand">New</Badge>}
        </div>
      </Link>

      <WishlistButton product={product} className="absolute top-3 right-3" />

      <div className="mt-3 flex flex-1 flex-col gap-1">
        <p className="text-xs font-medium tracking-wide text-ink-subtle uppercase">{product.brand}</p>
        <h3 className="line-clamp-2 text-sm font-medium text-ink">
          <Link href={`/product/${product.slug}`} className="hover:text-brand-700">
            {product.name}
          </Link>
        </h3>
        <Rating value={product.rating} count={product.reviewCount} />
        <Price price={product.price} compareAtPrice={product.compareAtPrice} className="mt-auto pt-1" />
      </div>
    </article>
  );
}
