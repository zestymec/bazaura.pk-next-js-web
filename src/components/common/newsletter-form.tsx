"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { subscribeNewsletter } from "@/services/newsletter";

export function NewsletterForm({ variant = "light" }: { variant?: "light" | "dark" }) {
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email") ?? "");
    setStatus("loading");
    try {
      await subscribeNewsletter(email);
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return <p className="text-sm font-medium text-brand-400">Thanks! You&apos;re subscribed.</p>;
  }

  const dark = variant === "dark";

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-2">
      <label htmlFor={`newsletter-${variant}`} className="sr-only">
        Email address
      </label>
      <input
        id={`newsletter-${variant}`}
        name="email"
        type="email"
        required
        placeholder="you@example.com"
        className={cn(
          "h-11 rounded-full px-4 text-sm focus:outline-none",
          dark
            ? "border border-white/15 bg-white/5 text-white placeholder:text-white/40 focus:border-brand-400"
            : "border border-line bg-white text-ink focus:border-brand-600",
        )}
      />
      <button
        type="submit"
        disabled={status === "loading"}
        className="h-11 rounded-full bg-brand-600 text-sm font-semibold text-white hover:bg-brand-500 disabled:opacity-60"
      >
        {status === "loading" ? "Subscribing…" : "Subscribe"}
      </button>
      {status === "error" && <p className="text-xs text-danger">Something went wrong. Try again.</p>}
    </form>
  );
}
