import { cn, discountPercent, formatPrice } from "@/lib/utils";

interface PriceProps {
  price: number;
  compareAtPrice?: number;
  size?: "sm" | "md" | "lg";
  showDiscount?: boolean;
  className?: string;
}

const sizeClass = { sm: "text-sm", md: "text-base", lg: "text-2xl md:text-3xl" };

export function Price({ price, compareAtPrice, size = "md", showDiscount, className }: PriceProps) {
  const discount = discountPercent(price, compareAtPrice);

  return (
    <div className={cn("flex flex-wrap items-baseline gap-x-2 gap-y-1", className)}>
      <span className={cn("font-bold text-ink", sizeClass[size])}>{formatPrice(price)}</span>
      {discount > 0 && (
        <>
          <span className="text-sm text-ink-subtle line-through">
            {formatPrice(compareAtPrice!)}
          </span>
          {showDiscount && <span className="text-sm font-semibold text-brand-600">-{discount}%</span>}
        </>
      )}
    </div>
  );
}
