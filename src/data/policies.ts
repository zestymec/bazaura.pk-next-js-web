export interface Policy {
  slug: string;
  title: string;
  updated: string;
  sections: { heading: string; body: string[] }[];
}

export const policies: Policy[] = [
  {
    slug: "shipping",
    title: "Shipping Policy",
    updated: "October 2026",
    sections: [
      {
        heading: "Delivery time",
        body: [
          "Orders are dispatched within 24–48 hours. Delivery takes 2–3 working days in major cities and 3–5 working days elsewhere in Pakistan.",
        ],
      },
      {
        heading: "Shipping charges",
        body: [
          "Free delivery on orders above Rs 3,000. A flat fee of Rs 250 applies to orders below this amount.",
        ],
      },
      {
        heading: "Order tracking",
        body: ["A tracking number is shared via SMS and email once your order has shipped."],
      },
    ],
  },
  {
    slug: "returns",
    title: "Returns & Exchange",
    updated: "October 2026",
    sections: [
      {
        heading: "7-day returns",
        body: [
          "Items can be returned or exchanged within 7 days of delivery, provided they are unused, unwashed and in original packaging with tags attached.",
        ],
      },
      {
        heading: "Non-returnable items",
        body: ["Beauty and personal care products, undergarments and sale items marked final sale."],
      },
      {
        heading: "Refunds",
        body: [
          "Refunds are processed within 5–7 working days after the returned item passes quality check, to your bank account or wallet.",
        ],
      },
    ],
  },
  {
    slug: "privacy",
    title: "Privacy Policy",
    updated: "October 2026",
    sections: [
      {
        heading: "Information we collect",
        body: [
          "We collect your name, phone, email and delivery address to process orders, and anonymous usage data to improve the site.",
        ],
      },
      {
        heading: "How we use it",
        body: [
          "Your information is used only to fulfil orders, provide support and — with your consent — send offers. We never sell your data.",
        ],
      },
    ],
  },
  {
    slug: "terms",
    title: "Terms & Conditions",
    updated: "October 2026",
    sections: [
      {
        heading: "General",
        body: [
          "By using bazaura.pk you agree to these terms. Prices and availability may change without prior notice.",
        ],
      },
      {
        heading: "Orders",
        body: [
          "We reserve the right to cancel any order due to stock unavailability, pricing errors or suspected fraud. You will be notified and refunded in full where applicable.",
        ],
      },
    ],
  },
];
