import { NewsletterForm } from "@/components/common/newsletter-form";

export function NewsletterSection() {
  return (
    <section className="container-page section">
      <div className="grid items-center gap-8 rounded-3xl bg-brand-50 px-6 py-12 md:grid-cols-2 md:px-12">
        <div>
          <h2 className="text-2xl font-bold md:text-3xl">Get Rs 500 off your first order</h2>
          <p className="mt-2 text-ink-muted">
            Join the Bazaura club for exclusive deals, early sale access and new drops.
          </p>
        </div>
        <div className="md:justify-self-end md:w-full md:max-w-sm">
          <NewsletterForm />
        </div>
      </div>
    </section>
  );
}
