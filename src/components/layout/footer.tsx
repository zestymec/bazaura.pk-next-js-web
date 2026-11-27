import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { footerNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { NewsletterForm } from "@/components/common/newsletter-form";
import { Logo } from "./logo";

const socials = [
  { label: "Facebook", href: siteConfig.socials.facebook },
  { label: "Instagram", href: siteConfig.socials.instagram },
  { label: "TikTok", href: siteConfig.socials.tiktok },
  { label: "YouTube", href: siteConfig.socials.youtube },
];

const paymentMethods = ["COD", "JazzCash", "Easypaisa", "Visa", "Mastercard"];

export function Footer() {
  return (
    <footer className="mt-auto bg-ink text-white/70">
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo inverted />
          <p className="mt-4 max-w-sm text-sm leading-6">{siteConfig.description}</p>
          <ul className="mt-6 space-y-2.5 text-sm">
            <li className="flex items-center gap-2.5">
              <Phone className="size-4 text-brand-500" /> {siteConfig.contact.phone}
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="size-4 text-brand-500" /> {siteConfig.contact.email}
            </li>
            <li className="flex items-center gap-2.5">
              <MapPin className="size-4 text-brand-500" /> {siteConfig.contact.address}
            </li>
          </ul>
        </div>

        {footerNav.map((group) => (
          <div key={group.title} className="lg:col-span-2">
            <h3 className="mb-4 text-sm font-semibold text-white">{group.title}</h3>
            <ul className="space-y-2.5 text-sm">
              {group.items.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-white">
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="md:col-span-2 lg:col-span-2">
          <h3 className="mb-4 text-sm font-semibold text-white">Stay in the loop</h3>
          <p className="mb-4 text-sm">Exclusive deals & new drops, straight to your inbox.</p>
          <NewsletterForm variant="dark" />
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-4 py-6 text-xs sm:flex-row">
          <div>
            <p>© {siteConfig.domain} — All rights reserved.</p>
            <p className="mt-0.5 text-[11px] text-white/50">
              Designed &amp; Developed by{" "}
              <a
                href="https://zestymec.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 underline underline-offset-2 transition-colors hover:text-white"
              >
                Zestymec
              </a>
            </p>
          </div>
          <ul className="flex gap-5">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <ul className="flex flex-wrap justify-center gap-2" aria-label="Accepted payment methods">
            {paymentMethods.map((m) => (
              <li key={m} className="rounded-md bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white/80">
                {m}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
