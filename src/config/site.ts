export const siteConfig = {
  name: "Bazaura",
  domain: "bazaura.pk",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://bazaura.pk",
  tagline: "Pakistan's Smart Shopping Destination",
  description:
    "Shop the latest fashion, electronics, home essentials and more at Bazaura.pk. Cash on delivery, fast nationwide shipping and easy returns.",
  locale: "en_PK",
  currency: "PKR",
  contact: {
    email: "support@bazaura.pk",
    phone: "+92 300 0000000",
    whatsapp: "923000000000",
    address: "Lahore, Pakistan",
    hours: "Mon – Sat, 10am – 8pm",
  },
  socials: {
    facebook: "https://facebook.com/bazaura.pk",
    instagram: "https://instagram.com/bazaura.pk",
    tiktok: "https://tiktok.com/@bazaura.pk",
    youtube: "https://youtube.com/@bazaura.pk",
  },
  shipping: {
    freeShippingThreshold: 3000,
    flatRate: 250,
  },
} as const;

export type SiteConfig = typeof siteConfig;
