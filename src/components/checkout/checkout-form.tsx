"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ShoppingBag } from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Field, Input, Select, Textarea } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useMounted } from "@/hooks/use-mounted";
import { MAJOR_CITIES, PAYMENT_METHODS, PROVINCES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { checkoutSchema } from "@/lib/validations";
import { createOrder } from "@/services/orders";
import { useCartStore } from "@/store/cart-store";
import type { PaymentMethod } from "@/types";
import { OrderSummary } from "./order-summary";

type FieldErrors = Record<string, string[] | undefined>;

export function CheckoutForm() {
  const router = useRouter();
  const mounted = useMounted();
  const items = useCartStore((s) => s.items);
  const clearCart = useCartStore((s) => s.clearCart);
  const [payment, setPayment] = useState<PaymentMethod>("cod");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const [placed, setPlaced] = useState(false);

  if (!mounted) return <Skeleton className="h-[600px] w-full rounded-card" />;

  if (placed) return <Skeleton className="h-[600px] w-full rounded-card" />;

  if (items.length === 0) {
    return (
      <EmptyState
        icon={ShoppingBag}
        title="Your cart is empty"
        description="Add some products before checking out."
        action={{ label: "Go shopping", href: "/shop" }}
      />
    );
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;

    const parsed = checkoutSchema.safeParse({
      ...data,
      paymentMethod: payment,
      items: items.map((i) => ({
        productId: i.productId,
        quantity: i.quantity,
        selectedOptions: i.selectedOptions,
      })),
    });

    if (!parsed.success) {
      setErrors(z.flattenError(parsed.error).fieldErrors);
      setFormError("Please fix the highlighted fields.");
      return;
    }

    setErrors({});
    setFormError(null);

    startTransition(async () => {
      let orderId: string;
      try {
        ({ orderId } = await createOrder(parsed.data));
      } catch (error) {
        setFormError(error instanceof Error ? error.message : "Could not place your order. Please try again.");
        return;
      }

      setPlaced(true);
      clearCart();
      router.push(`/checkout/success?order=${orderId}`);
    });
  }

  const err = (name: string) => errors[name]?.[0];

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-8 lg:grid-cols-[1fr_400px]">
      <div className="space-y-8">
        <section className="rounded-card border border-line bg-white p-6">
          <h2 className="mb-5 text-lg font-semibold">1. Contact & delivery</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Full name *" htmlFor="fullName" error={err("fullName")}>
              <Input id="fullName" name="fullName" autoComplete="name" />
            </Field>
            <Field label="Mobile number *" htmlFor="phone" error={err("phone")}>
              <Input id="phone" name="phone" type="tel" placeholder="03xx xxxxxxx" autoComplete="tel" />
            </Field>
            <Field label="Email (for order updates)" htmlFor="email" error={err("email")} className="sm:col-span-2">
              <Input id="email" name="email" type="email" autoComplete="email" />
            </Field>
            <Field label="Province *" htmlFor="province" error={err("province")}>
              <Select id="province" name="province" defaultValue="">
                <option value="" disabled>
                  Select province
                </option>
                {PROVINCES.map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </Select>
            </Field>
            <Field label="City *" htmlFor="city" error={err("city")}>
              <Input id="city" name="city" list="cities" autoComplete="address-level2" />
              <datalist id="cities">
                {MAJOR_CITIES.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
            </Field>
            <Field label="Complete address *" htmlFor="address" error={err("address")} className="sm:col-span-2">
              <Input
                id="address"
                name="address"
                placeholder="House #, street, area / sector"
                autoComplete="street-address"
              />
            </Field>
            <Field label="Postal code" htmlFor="postalCode">
              <Input id="postalCode" name="postalCode" autoComplete="postal-code" />
            </Field>
            <Field label="Order notes" htmlFor="notes" className="sm:col-span-2">
              <Textarea id="notes" name="notes" placeholder="Landmark, delivery instructions…" className="min-h-20" />
            </Field>
          </div>
        </section>

        <section className="rounded-card border border-line bg-white p-6">
          <h2 className="mb-5 text-lg font-semibold">2. Payment method</h2>
          <div className="grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Payment method">
            {PAYMENT_METHODS.map((m) => (
              <label
                key={m.value}
                className={cn(
                  "flex cursor-pointer items-start gap-3 rounded-xl border-2 p-4 transition-colors",
                  payment === m.value ? "border-brand-700 bg-brand-50/50" : "border-line hover:border-ink-subtle",
                )}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value={m.value}
                  checked={payment === m.value}
                  onChange={() => setPayment(m.value)}
                  className="mt-1 accent-brand-700"
                />
                <span>
                  <span className="block text-sm font-semibold">{m.label}</span>
                  <span className="block text-xs text-ink-muted">{m.description}</span>
                </span>
              </label>
            ))}
          </div>
        </section>
      </div>

      <OrderSummary>
        {formError && (
          <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-danger">
            {formError}
          </p>
        )}
        <Button type="submit" size="lg" className="w-full" loading={pending}>
          {pending ? "Placing order…" : "Place order"}
        </Button>
      </OrderSummary>
    </form>
  );
}
