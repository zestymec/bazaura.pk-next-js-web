import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Order Confirmed",
  robots: { index: false },
};

async function OrderNumber({ searchParams }: Pick<PageProps<"/checkout/success">, "searchParams">) {
  const { order } = await searchParams;
  const id = Array.isArray(order) ? order[0] : order;
  if (!id) return null;
  return (
    <p className="mt-6 inline-block rounded-full bg-surface-muted px-5 py-2 text-sm">
      Order number: <span className="font-bold">{id}</span>
    </p>
  );
}

export default function CheckoutSuccessPage({ searchParams }: PageProps<"/checkout/success">) {
  return (
    <div className="container-page max-w-xl py-20 text-center">
      <div className="rounded-card border border-line bg-white p-10">
        <CheckCircle2 className="mx-auto size-16 text-brand-600" />
        <h1 className="mt-5 text-3xl font-bold">Thank you for your order!</h1>
        <p className="mt-3 text-ink-muted">
          We&apos;ve received your order and will call / SMS you shortly to confirm it.
        </p>
        <Suspense>
          <OrderNumber searchParams={searchParams} />
        </Suspense>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/shop" className={buttonVariants()}>
            Continue shopping
          </Link>
          <Link href="/track-order" className={buttonVariants({ variant: "outline" })}>
            Track order
          </Link>
        </div>
      </div>
    </div>
  );
}
