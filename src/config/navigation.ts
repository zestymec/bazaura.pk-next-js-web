import type { NavItem } from "@/types";

export const mainNav: NavItem[] = [
  { title: "New Arrivals", href: "/shop?sort=newest" },
  { title: "Men", href: "/category/men" },
  { title: "Women", href: "/category/women" },
  { title: "Electronics", href: "/category/electronics" },
  { title: "Home & Living", href: "/category/home-living" },
  { title: "Beauty", href: "/category/beauty" },
  { title: "Sale", href: "/shop?sale=true", highlight: true },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Shop",
    items: [
      { title: "All Products", href: "/shop" },
      { title: "New Arrivals", href: "/shop?sort=newest" },
      { title: "Best Sellers", href: "/shop?sort=popular" },
      { title: "Sale", href: "/shop?sale=true" },
    ],
  },
  {
    title: "Customer Care",
    items: [
      { title: "Contact Us", href: "/contact" },
      { title: "FAQs", href: "/faq" },
      { title: "Track Order", href: "/track-order" },
      { title: "Shipping Policy", href: "/policies/shipping" },
      { title: "Returns & Exchange", href: "/policies/returns" },
    ],
  },
  {
    title: "Company",
    items: [
      { title: "About Us", href: "/about" },
      { title: "Privacy Policy", href: "/policies/privacy" },
      { title: "Terms & Conditions", href: "/policies/terms" },
    ],
  },
];

export const accountNav: NavItem[] = [
  { title: "Dashboard", href: "/account" },
  { title: "My Orders", href: "/account/orders" },
  { title: "Addresses", href: "/account/addresses" },
  { title: "Wishlist", href: "/wishlist" },
  { title: "Settings", href: "/account/settings" },
];
