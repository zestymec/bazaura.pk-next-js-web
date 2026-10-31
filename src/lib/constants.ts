import type { PaymentMethod, SortOption } from "@/types";

export const PRODUCTS_PER_PAGE = 12;

export const SORT_OPTIONS: { label: string; value: SortOption }[] = [
  { label: "Featured", value: "featured" },
  { label: "Newest", value: "newest" },
  { label: "Best Selling", value: "popular" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
];

export const PRICE_RANGES = [
  { label: "Under Rs 2,000", min: 0, max: 2000 },
  { label: "Rs 2,000 – 5,000", min: 2000, max: 5000 },
  { label: "Rs 5,000 – 10,000", min: 5000, max: 10000 },
  { label: "Above Rs 10,000", min: 10000, max: undefined },
];

export const PROVINCES = [
  "Punjab",
  "Sindh",
  "Khyber Pakhtunkhwa",
  "Balochistan",
  "Islamabad Capital Territory",
  "Gilgit-Baltistan",
  "Azad Kashmir",
] as const;

export const MAJOR_CITIES = [
  "Karachi",
  "Lahore",
  "Islamabad",
  "Rawalpindi",
  "Faisalabad",
  "Multan",
  "Peshawar",
  "Quetta",
  "Sialkot",
  "Gujranwala",
  "Hyderabad",
  "Bahawalpur",
] as const;

export const PAYMENT_METHODS: { value: PaymentMethod; label: string; description: string }[] = [
  { value: "cod", label: "Cash on Delivery", description: "Pay when your order arrives" },
  { value: "jazzcash", label: "JazzCash", description: "Pay with your JazzCash wallet" },
  { value: "easypaisa", label: "Easypaisa", description: "Pay with your Easypaisa wallet" },
  { value: "card", label: "Debit / Credit Card", description: "Visa, Mastercard, UnionPay" },
];
