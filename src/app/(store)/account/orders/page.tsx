import type { Metadata } from "next";
import { OrdersTable } from "@/components/account/orders-table";
import { mockOrders } from "@/data/orders";

export const metadata: Metadata = { title: "My Orders" };

export default function OrdersPage() {
  return (
    <div>
      <h2 className="mb-4 text-xl font-semibold">Order history</h2>
      <OrdersTable orders={mockOrders} />
    </div>
  );
}
