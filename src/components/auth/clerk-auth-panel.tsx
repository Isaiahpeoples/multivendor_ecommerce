"use client";

import { ClerkLoaded, ClerkLoading } from "@clerk/nextjs";
import Link from "next/link";
import { ReactNode, useEffect, useState } from "react";

type ClerkWindow = Window & {
  Clerk?: {
    loaded?: boolean;
    status?: string;
  };
};

export default function ClerkAuthPanel({
  children,
}: {
  children: ReactNode;
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const started = Date.now();
    const clerkWindow = window as ClerkWindow;
    const timer = window.setInterval(() => {
      const status = clerkWindow.Clerk?.status;
      if (
        status === "error" ||
        (!clerkWindow.Clerk?.loaded && Date.now() - started > 8000)
      ) {
        setFailed(true);
        window.clearInterval(timer);
      }
      if (clerkWindow.Clerk?.loaded) {
        window.clearInterval(timer);
      }
    }, 250);

    return () => window.clearInterval(timer);
  }, []);

  if (failed) {
    return (
      <div className="max-w-lg rounded-md border bg-white p-8 text-center shadow-sm space-y-4">
        <h1 className="text-2xl font-bold text-[#222]">Sign-in could not load</h1>
        <p className="text-main-secondary leading-7">
          Clerk production keys only work on the live GoShop domain. Local
          development on localhost needs Clerk development keys that start with{" "}
          <code>pk_test_</code> and <code>sk_test_</code>.
        </p>
        <p className="text-main-secondary leading-7">
          Update those values in <code>.env</code>, restart{" "}
          <code>npm run dev</code>, then open this page again. Development
          accounts are separate from the live demo users.
        </p>
        <Link href="/" className="inline-block text-orange-background underline">
          Back to the store
        </Link>
      </div>
    );
  }

  return (
    <>
      <ClerkLoading>
        <p className="text-main-secondary">Loading sign-in...</p>
      </ClerkLoading>
      <ClerkLoaded>{children}</ClerkLoaded>
    </>
  );
}
