import { siteConfig } from "@/config/site";

/** Shared by the cart UI and the server-side order action so totals always match. */
export function calculateShipping(subtotal: number) {
  if (subtotal === 0) return 0;
  return subtotal >= siteConfig.shipping.freeShippingThreshold ? 0 : siteConfig.shipping.flatRate;
}
