import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Poppins } from "next/font/google";
import { siteConfig } from "@/config/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name}.pk — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}.pk`,
  },
  description: siteConfig.description,
  keywords: [
    "online shopping Pakistan",
    "BazAura",
    "bazaura.pk",
    "cash on delivery Pakistan",
    "lawn suits",
    "electronics Pakistan",
  ],
  applicationName: `${siteConfig.name}.pk`,
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: `${siteConfig.name}.pk`,
    title: `${siteConfig.name}.pk — ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name}.pk`,
    description: siteConfig.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#EC623A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-PK" className={`${jakarta.variable} ${poppins.variable}`}>
      <body className="flex min-h-dvh flex-col">{children}</body>
    </html>
  );
}
