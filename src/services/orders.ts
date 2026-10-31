import { api, USE_MOCK_API } from "@/lib/api-client";
import type { CheckoutPayload } from "@/lib/validations";

export interface CreateOrderResponse {
  orderId: string;
  total: number;
}

/**
 * POST /orders on the FastAPI backend.
 * The backend must re-calculate prices, stock and shipping — never trust client totals.
 */
export async function createOrder(payload: CheckoutPayload): Promise<CreateOrderResponse> {
  if (USE_MOCK_API) {
    await new Promise((r) => setTimeout(r, 800)); // simulate network
    return { orderId: `BZ-${Math.floor(100000 + Math.random() * 900000)}`, total: 0 };
  }

  return api.post<CreateOrderResponse>("/orders", payload);
}
