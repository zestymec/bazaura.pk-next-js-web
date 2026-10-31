import Image from "next/image";
import { Logo } from "@/components/layout/logo";
import logoFull from "../../../public/brand/logo-full.png";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <div className="flex flex-col px-6 py-8 sm:px-12">
        <Logo />
        <main className="flex flex-1 items-center justify-center py-12">
          <div className="w-full max-w-sm">{children}</div>
        </main>
      </div>

      <div className="relative hidden flex-col items-center justify-center overflow-hidden bg-brand-50 px-12 lg:flex">
        <div className="pointer-events-none absolute -top-32 -right-32 size-[28rem] rounded-full border-[48px] border-brand-100" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 size-80 rounded-full border-[36px] border-brand-100" />
        <div className="relative rounded-[2rem] bg-white p-10 shadow-card">
          <Image src={logoFull} alt="BazAura" priority className="h-44 w-auto" />
        </div>
        <blockquote className="relative mt-10 max-w-md text-center">
          <p className="font-display text-2xl font-semibold text-ink">
            &ldquo;Fast delivery, genuine products and COD — my go-to store.&rdquo;
          </p>
          <footer className="mt-3 text-ink-muted">— Ayesha K., Karachi</footer>
        </blockquote>
      </div>
    </div>
  );
}
