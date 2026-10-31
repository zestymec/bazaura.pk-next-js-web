import type { Order } from "@/types";

/** Placeholder orders until the account API is connected. */
export const mockOrders: Order[] = [
  { id: "BZ-284519", createdAt: "2026-10-24", status: "shipped", total: 10498, itemCount: 2 },
  { id: "BZ-271003", createdAt: "2026-10-02", status: "delivered", total: 6499, itemCount: 1 },
  { id: "BZ-259887", createdAt: "2026-09-11", status: "delivered", total: 3748, itemCount: 3 },
  { id: "BZ-240112", createdAt: "2026-08-19", status: "cancelled", total: 1899, itemCount: 1 },
];
