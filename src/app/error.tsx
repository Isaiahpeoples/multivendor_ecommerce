"use client";

import Link from "next/link";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen grid place-items-center bg-[#f5f5f5] px-4">
      <div className="bg-white rounded-md p-8 max-w-md text-center space-y-4">
        <h1 className="text-3xl font-bold">Something went wrong</h1>
        <p className="text-main-secondary">
          This page could not be loaded. Try again, or return to the homepage.
        </p>
        <div className="flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={reset}
            className="text-orange-background underline"
          >
            Try again
          </button>
          <Link href="/" className="text-orange-background underline">
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}
