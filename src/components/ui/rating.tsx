import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface RatingProps {
  value: number;
  count?: number;
  size?: "sm" | "md";
  className?: string;
}

export function Rating({ value, count, size = "sm", className }: RatingProps) {
  const iconSize = size === "sm" ? "size-3.5" : "size-4.5";

  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <div className="flex" aria-label={`Rated ${value} out of 5`}>
        {Array.from({ length: 5 }, (_, i) => (
          <Star
            key={i}
            aria-hidden
            className={cn(
              iconSize,
              i < Math.round(value) ? "fill-accent-500 text-accent-500" : "fill-line text-line",
            )}
          />
        ))}
      </div>
      {count !== undefined && <span className="text-xs text-ink-muted">({count})</span>}
    </div>
  );
}
