"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRight, Menu, X } from "lucide-react";
import { accountNav, mainNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { useLockBodyScroll } from "@/hooks/use-lock-body-scroll";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";
import { SearchBar } from "./search-bar";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  useLockBodyScroll(open);
  const close = () => setOpen(false);

  return (
    <>
      <button
        type="button"
        aria-label="Open menu"
        onClick={() => setOpen(true)}
        className="flex size-10 items-center justify-center rounded-full hover:bg-surface-muted lg:hidden"
      >
        <Menu className="size-6" />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="absolute inset-0 animate-fade-in bg-ink/50" onClick={close} />
          <aside className="absolute inset-y-0 left-0 flex w-[86%] max-w-sm animate-slide-in-left flex-col bg-white">
            <div className="flex items-center justify-between border-b border-line p-4">
              <Logo />
              <button
                type="button"
                aria-label="Close menu"
                onClick={close}
                className="flex size-10 items-center justify-center rounded-full hover:bg-surface-muted"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="p-4">
              <SearchBar />
            </div>

            <nav className="flex-1 overflow-y-auto px-2">
              {mainNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={close}
                  className={cn(
                    "flex items-center justify-between rounded-lg px-3 py-3 font-medium hover:bg-surface-muted",
                    item.highlight && "font-semibold text-brand-600",
                  )}
                >
                  {item.title}
                  <ChevronRight className="size-4 text-ink-subtle" />
                </Link>
              ))}

              <p className="mt-6 mb-2 px-3 text-xs font-semibold tracking-wider text-ink-subtle uppercase">
                Account
              </p>
              {accountNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={close}
                  className="block rounded-lg px-3 py-2.5 text-sm text-ink-muted hover:bg-surface-muted hover:text-ink"
                >
                  {item.title}
                </Link>
              ))}
            </nav>

            <div className="border-t border-line p-4 text-sm text-ink-muted">
              Need help? <span className="font-semibold text-ink">{siteConfig.contact.phone}</span>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
