import Link from "next/link";
import { Lock } from "lucide-react";
import { Logo } from "@/components/layout/logo";

/** Distraction-free layout for checkout — no main nav, no footer links. */
export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="border-b border-line bg-white">
        <div className="container-page flex h-16 items-center justify-between">
          <Logo />
          <p className="flex items-center gap-2 text-sm font-medium text-ink-muted">
            <Lock className="size-4 text-brand-700" /> Secure checkout
          </p>
        </div>
      </header>
      <main className="flex-1 bg-surface-muted">{children}</main>
      <footer className="border-t border-line py-6 text-center text-xs text-ink-muted">
        <Link href="/policies/returns" className="hover:text-ink">Returns</Link>
        <span className="mx-3">·</span>
        <Link href="/policies/privacy" className="hover:text-ink">Privacy</Link>
        <span className="mx-3">·</span>
        <Link href="/contact" className="hover:text-ink">Help</Link>
      </footer>
    </>
  );
}
