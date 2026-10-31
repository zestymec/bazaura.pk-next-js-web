import Image from "next/image";
import { Logo } from "@/components/layout/logo";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <div className="flex flex-col px-6 py-8 sm:px-12">
        <Logo />
        <main className="flex flex-1 items-center justify-center py-12">
          <div className="w-full max-w-sm">{children}</div>
        </main>
      </div>
      <div className="relative hidden bg-brand-950 lg:block">
        <Image
          src="https://picsum.photos/seed/bz-auth/1000/1400"
          alt=""
          fill
          sizes="50vw"
          className="object-cover opacity-50"
        />
        <div className="absolute inset-x-12 bottom-12 text-white">
          <p className="text-3xl font-bold">&ldquo;Fast delivery, genuine products and COD — my go-to store.&rdquo;</p>
          <p className="mt-4 text-white/70">— Ayesha K., Karachi</p>
        </div>
      </div>
    </div>
  );
}
