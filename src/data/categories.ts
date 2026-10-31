import type { Category } from "@/types";

const img = (seed: string) => `https://picsum.photos/seed/${seed}/800/800`;

export const categories: Category[] = [
  {
    id: "cat_1",
    slug: "men",
    name: "Men",
    description: "Shirts, kurtas, trousers and everyday essentials for men.",
    image: img("bz-men"),
  },
  {
    id: "cat_2",
    slug: "women",
    name: "Women",
    description: "Lawn, pret, unstitched and western wear for women.",
    image: img("bz-women"),
  },
  {
    id: "cat_3",
    slug: "electronics",
    name: "Electronics",
    description: "Earbuds, smart watches, chargers and gadgets.",
    image: img("bz-electronics"),
  },
  {
    id: "cat_4",
    slug: "home-living",
    name: "Home & Living",
    description: "Décor, kitchen and bedding to upgrade your home.",
    image: img("bz-home"),
  },
  {
    id: "cat_5",
    slug: "beauty",
    name: "Beauty",
    description: "Skincare, fragrances and personal care.",
    image: img("bz-beauty"),
  },
  {
    id: "cat_6",
    slug: "accessories",
    name: "Accessories",
    description: "Watches, wallets, bags and more.",
    image: img("bz-accessories"),
  },
];
