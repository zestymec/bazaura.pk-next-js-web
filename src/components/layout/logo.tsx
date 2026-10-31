import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import logoMark from "../../../public/brand/logo-mark.png";

interface LogoProps {
  className?: string;
  /** For dark backgrounds (footer) */
  inverted?: boolean;
  /** Hide the wordmark and show only the bag icon */
  iconOnly?: boolean;
}

export function Logo({ className, inverted, iconOnly }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="BazAura.pk home"
      className={cn("flex shrink-0 items-center gap-2", className)}
    >
      <Image src={logoMark} alt="" priority className="h-10 w-auto lg:h-11" />
      {!iconOnly && (
        <span className="font-display text-[1.6rem] leading-none font-bold tracking-tight text-brand-500">
          BazAura
          <span className={cn("text-base font-semibold", inverted ? "text-white/60" : "text-ink-subtle")}>
            .pk
          </span>
        </span>
      )}
    </Link>
  );
}
