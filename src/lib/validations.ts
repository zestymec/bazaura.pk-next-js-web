import { z } from "zod";
import { PROVINCES } from "@/lib/constants";

/** Pakistani mobile: 03XXXXXXXXX or +923XXXXXXXXX (spaces/dashes allowed) */
const pkPhone = z
  .string()
  .trim()
  .transform((v) => v.replace(/[\s-]/g, ""))
  .refine((v) => /^(\+92|0)3\d{9}$/.test(v), "Enter a valid mobile number, e.g. 0300 1234567");

export const checkoutSchema = z.object({
  fullName: z.string().trim().min(3, "Please enter your full name"),
  phone: pkPhone,
  email: z.union([z.email("Enter a valid email"), z.literal("")]).optional(),
  province: z.enum(PROVINCES, { error: "Select your province" }),
  city: z.string().trim().min(2, "Enter your city"),
  address: z.string().trim().min(10, "Please enter your complete address"),
  postalCode: z.string().trim().optional(),
  notes: z.string().trim().max(500).optional(),
  paymentMethod: z.enum(["cod", "jazzcash", "easypaisa", "card"]),
  items: z
    .array(
      z.object({
        productId: z.string(),
        quantity: z.number().int().positive(),
        selectedOptions: z.record(z.string(), z.string()).optional(),
      }),
    )
    .min(1, "Your cart is empty"),
});

export type CheckoutInput = z.input<typeof checkoutSchema>;
export type CheckoutPayload = z.output<typeof checkoutSchema>;
