import Link from "next/link";
import { Heart, MapPin, Package } from "lucide-react";
import { OrdersTable } from "@/components/account/orders-table";
import { mockOrders } from "@/data/orders";

const shortcuts = [
  { icon: Package, title: "Orders", text: "Track, return or buy again", href: "/account/orders" },
  { icon: MapPin, title: "Addresses", text: "Manage delivery addresses", href: "/account/addresses" },
  { icon: Heart, title: "Wishlist", text: "Items you saved for later", href: "/wishlist" },
];

export default function AccountDashboardPage() {
  return (
    <div className="space-y-10">
      <div className="rounded-card bg-brand-50 p-6">
        <p className="text-sm text-brand-800">Welcome back 👋</p>
        <p className="mt-1 text-xl font-bold">Guest Customer</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {shortcuts.map(({ icon: Icon, title, text, href }) => (
          <Link
            key={href}
            href={href}
            className="rounded-card border border-line p-5 transition-shadow hover:shadow-card"
          >
            <Icon className="size-6 text-brand-700" />
            <p className="mt-3 font-semibold">{title}</p>
            <p className="text-sm text-ink-muted">{text}</p>
          </Link>
        ))}
      </div>

      <div>
        <h2 className="mb-4 text-lg font-semibold">Recent orders</h2>
        <OrdersTable orders={mockOrders.slice(0, 3)} />
      </div>
    </div>
  );
}
