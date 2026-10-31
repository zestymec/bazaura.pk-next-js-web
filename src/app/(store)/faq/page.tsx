import type { Metadata } from "next";
import { ChevronDown } from "lucide-react";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
};

const faqs = [
  {
    q: "Do you offer Cash on Delivery?",
    a: "Yes! Cash on Delivery is available across Pakistan. You can also pay via JazzCash, Easypaisa or debit/credit card.",
  },
  {
    q: "How long does delivery take?",
    a: "2–3 working days in major cities and 3–5 working days for other areas.",
  },
  {
    q: "How much is shipping?",
    a: "Delivery is free on orders above Rs 3,000. Below that, a flat Rs 250 fee applies.",
  },
  {
    q: "Can I return or exchange a product?",
    a: "Yes, within 7 days of delivery if the item is unused and in original packaging. See our Returns policy for details.",
  },
  {
    q: "How can I track my order?",
    a: "Use the Track Order page with your order number and phone, or follow the tracking link sent by SMS.",
  },
  {
    q: "Are your products original?",
    a: "Absolutely. We source directly from brands and authorised distributors only.",
  },
];

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="container-page max-w-3xl py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <h1 className="text-3xl font-bold md:text-4xl">Frequently Asked Questions</h1>
      <p className="mt-3 text-ink-muted">Everything you need to know about shopping with us.</p>

      <div className="mt-10 divide-y divide-line border-y border-line">
        {faqs.map((f) => (
          <details key={f.q} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
              {f.q}
              <ChevronDown className="size-5 shrink-0 text-ink-muted transition-transform group-open:rotate-180" />
            </summary>
            <p className="mt-3 leading-7 text-ink-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
