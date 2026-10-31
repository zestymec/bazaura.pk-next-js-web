import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Addresses" };

export default function AddressesPage() {
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold">Saved addresses</h2>
        <Button size="sm">
          <Plus className="size-4" /> Add address
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-card border-2 border-brand-500 p-5">
          <div className="flex items-center justify-between">
            <p className="font-semibold">Home</p>
            <Badge tone="success">Default</Badge>
          </div>
          <p className="mt-3 text-sm leading-6 text-ink-muted">
            Guest Customer
            <br />
            House 12, Street 4, DHA Phase 5
            <br />
            Lahore, Punjab
            <br />
            0300 0000000
          </p>
        </div>
      </div>
    </div>
  );
}
