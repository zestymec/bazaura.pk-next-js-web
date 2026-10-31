import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className, inverted }: { className?: string; inverted?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="Bazaura.pk home"
      className={cn("flex items-center gap-2 font-display text-2xl font-extrabold", className)}
    >
      <span className="flex size-9 items-center justify-center rounded-xl bg-brand-700 text-lg text-white">
        B
      </span>
      <span className={inverted ? "text-white" : "text-ink"}>
        bazaura<span className="text-brand-600">.pk</span>
      </span>
    </Link>
  );
}
