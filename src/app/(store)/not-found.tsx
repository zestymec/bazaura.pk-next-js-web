import Link from "next/link";
import { PackageX } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

/** Rendered inside the store layout when a page calls notFound() (e.g. unknown product). */
export default function StoreNotFound() {
  return (
    <div className="container-page flex flex-col items-center py-24 text-center">
      <PackageX className="size-14 text-ink-subtle" />
      <h1 className="mt-5 text-2xl font-bold md:text-3xl">We couldn&apos;t find that</h1>
      <p className="mt-3 max-w-md text-ink-muted">
        This product or page is unavailable. It may be sold out or the link may be incorrect.
      </p>
      <Link href="/shop" className={buttonVariants({ className: "mt-8" })}>
        Continue shopping
      </Link>
    </div>
  );
}
