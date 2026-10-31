export interface NavItem {
  title: string;
  href: string;
  highlight?: boolean;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
}

export interface ProductVariantOption {
  name: string; // e.g. "Size", "Color"
  values: string[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  description: string;
  categorySlug: string;
  price: number;
  compareAtPrice?: number;
  images: string[];
  rating: number;
  reviewCount: number;
  stock: number;
  tags: string[];
  options?: ProductVariantOption[];
  isNew?: boolean;
  isFeatured?: boolean;
  createdAt: string;
}

export interface CartItem {
  /** Unique per product + selected options */
  key: string;
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  stock: number;
  selectedOptions?: Record<string, string>;
}

export type SortOption = "featured" | "newest" | "price-asc" | "price-desc" | "popular";

export interface ProductFilters {
  category?: string;
  q?: string;
  sort?: SortOption;
  minPrice?: number;
  maxPrice?: number;
  sale?: boolean;
  page?: number;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export type PaymentMethod = "cod" | "jazzcash" | "easypaisa" | "card";

export interface Address {
  fullName: string;
  phone: string;
  email?: string;
  city: string;
  province: string;
  address: string;
  postalCode?: string;
}

export type OrderStatus = "pending" | "confirmed" | "shipped" | "delivered" | "cancelled";

export interface Order {
  id: string;
  createdAt: string;
  status: OrderStatus;
  total: number;
  itemCount: number;
}
