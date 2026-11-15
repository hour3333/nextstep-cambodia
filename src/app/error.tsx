"use client";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

/**
 * Route-level error boundary. Rendered inside the root layout, so the I18n
 * context is available — but we keep text bilingual inline in case the
 * provider itself failed.
 */
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <div className="container-page flex flex-col items-center py-24 text-center">
      <h1 className="text-2xl font-semibold tracking-tight">មានបញ្ហាកើតឡើង · Something went wrong</h1>
      <p className="mt-3 max-w-md text-ink-muted">
        សូមព្យាយាមម្ដងទៀតក្នុងពេលបន្តិចទៀត។ Please try again in a moment.
      </p>
      {error.digest && <p className="mt-2 text-xs text-ink-subtle">Ref: {error.digest}</p>}
      <Button className="mt-8" onClick={reset}>
        ព្យាយាមម្ដងទៀត · Try again
      </Button>
    </div>
  );
}
