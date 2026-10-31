import { api, USE_MOCK_API } from "@/lib/api-client";

/** POST /newsletter/subscribe on the FastAPI backend. */
export async function subscribeNewsletter(email: string): Promise<void> {
  if (USE_MOCK_API) {
    await new Promise((r) => setTimeout(r, 500));
    return;
  }
  await api.post("/newsletter/subscribe", { email });
}
