import type { Metadata } from "next";
import { PackageSearch } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";

export const metadata: Metadata = {
  title: "Track Your Order",
};

export default function TrackOrderPage() {
  return (
    <div className="container-page max-w-lg py-16">
      <div className="text-center">
        <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-brand-50 text-brand-700">
          <PackageSearch className="size-7" />
        </span>
        <h1 className="mt-5 text-3xl font-bold">Track your order</h1>
        <p className="mt-2 text-ink-muted">Enter your order number and phone to see the latest status.</p>
      </div>

      {/* TODO: connect to order tracking API / courier integration */}
      <form className="mt-8 space-y-5 rounded-card border border-line p-6">
        <Field label="Order number" htmlFor="orderId">
          <Input id="orderId" name="orderId" placeholder="BZ-XXXXXX" required />
        </Field>
        <Field label="Phone number" htmlFor="phone">
          <Input id="phone" name="phone" type="tel" placeholder="03xx xxxxxxx" required />
        </Field>
        <Button type="submit" size="lg" className="w-full">
          Track order
        </Button>
      </form>
    </div>
  );
}
