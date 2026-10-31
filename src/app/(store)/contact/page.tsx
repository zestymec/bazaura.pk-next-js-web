import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, Input, Textarea } from "@/components/ui/input";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with the BazAura.pk customer care team.",
};

const channels = [
  { icon: Phone, label: "Call us", value: siteConfig.contact.phone },
  { icon: MessageCircle, label: "WhatsApp", value: `+${siteConfig.contact.whatsapp}` },
  { icon: Mail, label: "Email", value: siteConfig.contact.email },
  { icon: MapPin, label: "Office", value: siteConfig.contact.address },
  { icon: Clock, label: "Hours", value: siteConfig.contact.hours },
];

export default function ContactPage() {
  return (
    <div className="container-page py-12">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold md:text-4xl">We&apos;re here to help</h1>
        <p className="mt-3 text-ink-muted">
          Questions about an order, a product or a return? Reach out and our team will get back to you
          within 24 hours.
        </p>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.4fr]">
        <ul className="space-y-4">
          {channels.map(({ icon: Icon, label, value }) => (
            <li key={label} className="flex items-center gap-4 rounded-card border border-line p-4">
              <span className="flex size-11 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                <Icon className="size-5" />
              </span>
              <div>
                <p className="text-xs text-ink-muted">{label}</p>
                <p className="font-semibold">{value}</p>
              </div>
            </li>
          ))}
        </ul>

        {/* TODO: wire to a server action / email service */}
        <form className="grid gap-5 rounded-card border border-line p-6 sm:grid-cols-2 md:p-8">
          <Field label="Full name" htmlFor="name">
            <Input id="name" name="name" required autoComplete="name" />
          </Field>
          <Field label="Phone" htmlFor="phone">
            <Input id="phone" name="phone" type="tel" placeholder="03xx xxxxxxx" autoComplete="tel" />
          </Field>
          <Field label="Email" htmlFor="email" className="sm:col-span-2">
            <Input id="email" name="email" type="email" required autoComplete="email" />
          </Field>
          <Field label="Order number (optional)" htmlFor="order" className="sm:col-span-2">
            <Input id="order" name="order" placeholder="BZ-XXXXXX" />
          </Field>
          <Field label="Message" htmlFor="message" className="sm:col-span-2">
            <Textarea id="message" name="message" required />
          </Field>
          <Button type="submit" size="lg" className="sm:col-span-2">
            Send message
          </Button>
        </form>
      </div>
    </div>
  );
}
