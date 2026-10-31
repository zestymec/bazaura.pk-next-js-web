import type { Metadata } from "next";
import { WishlistView } from "@/components/account/wishlist-view";

export const metadata: Metadata = {
  title: "My Wishlist",
  robots: { index: false },
};

export default function WishlistPage() {
  return (
    <div className="container-page py-10">
      <h1 className="mb-8 text-3xl font-bold">My Wishlist</h1>
      <WishlistView />
    </div>
  );
}
