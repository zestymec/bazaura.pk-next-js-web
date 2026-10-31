import { formatPrice } from "@/lib/utils";
import type { Order } from "@/types";
import { OrderStatusBadge } from "./order-status-badge";

const dateFormatter = new Intl.DateTimeFormat("en-PK", { day: "numeric", month: "short", year: "numeric" });

export function OrdersTable({ orders }: { orders: Order[] }) {
  return (
    <div className="overflow-x-auto rounded-card border border-line">
      <table className="w-full min-w-[560px] text-left text-sm">
        <thead className="bg-surface-muted text-xs tracking-wide text-ink-muted uppercase">
          <tr>
            <th className="px-5 py-3 font-semibold">Order</th>
            <th className="px-5 py-3 font-semibold">Date</th>
            <th className="px-5 py-3 font-semibold">Items</th>
            <th className="px-5 py-3 font-semibold">Total</th>
            <th className="px-5 py-3 font-semibold">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {orders.map((order) => (
            <tr key={order.id} className="hover:bg-surface-muted/60">
              <td className="px-5 py-4 font-semibold">{order.id}</td>
              <td className="px-5 py-4 text-ink-muted">{dateFormatter.format(new Date(order.createdAt))}</td>
              <td className="px-5 py-4 text-ink-muted">{order.itemCount}</td>
              <td className="px-5 py-4 font-medium">{formatPrice(order.total)}</td>
              <td className="px-5 py-4">
                <OrderStatusBadge status={order.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
