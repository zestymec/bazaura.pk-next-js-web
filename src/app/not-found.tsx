import Link from "next/link";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="container-page flex flex-1 flex-col items-center justify-center py-24 text-center">
        <p className="text-7xl font-extrabold text-brand-700">404</p>
        <h1 className="mt-4 text-2xl font-bold md:text-3xl">Page not found</h1>
        <p className="mt-3 max-w-md text-ink-muted">
          The page you&apos;re looking for doesn&apos;t exist or may have been moved.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className={buttonVariants()}>
            Back to home
          </Link>
          <Link href="/shop" className={buttonVariants({ variant: "outline" })}>
            Browse products
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
