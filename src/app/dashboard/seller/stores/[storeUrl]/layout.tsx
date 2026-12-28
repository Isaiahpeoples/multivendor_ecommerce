import { ReactNode } from "react";
import { redirect } from "next/navigation";

import DashboardShell from "@/components/dashboard/dashboard-shell";
import Sidebar from "@/components/dashboard/sidebar/sidebar";
import { requireOwnedStore } from "@/lib/store-access";
import { currentUser } from "@clerk/nextjs/server";
import { db } from "@/lib/db";

export default async function SellerStoreDashboardLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: { storeUrl: string };
}) {
  const user = await currentUser();
  if (!user) redirect("/");

  await requireOwnedStore(params.storeUrl);

  const stores = await db.store.findMany({
    where: {
      userId: user.id,
    },
  });

  return (
    <DashboardShell sidebar={<Sidebar stores={stores} />}>
      {children}
    </DashboardShell>
  );
}
