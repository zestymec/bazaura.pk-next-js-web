"use client";

import { useEffect } from "react";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function StoreError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // TODO: report to error tracking (Sentry etc.)
    console.error(error);
  }, [error]);

  return (
    <div className="container-page flex flex-col items-center py-24 text-center">
      <AlertTriangle className="size-14 text-accent-500" />
      <h1 className="mt-5 text-2xl font-bold">Something went wrong</h1>
      <p className="mt-3 max-w-md text-ink-muted">
        We hit an unexpected error. Please try again — if it keeps happening, contact support.
      </p>
      <Button onClick={reset} className="mt-8">
        Try again
      </Button>
    </div>
  );
}
