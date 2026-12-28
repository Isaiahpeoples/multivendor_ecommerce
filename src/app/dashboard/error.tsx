"use client";

import Link from "next/link";

export default function DashboardError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-[60vh] grid place-items-center px-4">
      <div className="bg-background border rounded-md p-8 max-w-md text-center space-y-4">
        <h1 className="text-2xl font-bold">Dashboard page unavailable</h1>
        <p className="text-muted-foreground">
          This dashboard view could not be loaded. Try again or return to the
          storefront.
        </p>
        <div className="flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={reset}
            className="underline"
          >
            Try again
          </button>
          <Link href="/" className="underline">
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}
