import type { Metadata } from "next";
import { Suspense } from "react";
import { AccountNav } from "@/components/account/account-nav";

export const metadata: Metadata = {
  title: { default: "My Account", template: "%s | My Account" },
  robots: { index: false },
};

// TODO: protect these routes once auth is added (check session in proxy.ts + in each page)
export default function AccountLayout({ children }: LayoutProps<"/account">) {
  return (
    <div className="container-page py-10">
      <h1 className="mb-8 text-3xl font-bold">My Account</h1>
      <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
        <aside>
          <Suspense>
            <AccountNav />
          </Suspense>
        </aside>
        <section>{children}</section>
      </div>
    </div>
  );
}
