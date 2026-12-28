import { db } from "@/lib/db";
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export async function requireOwnedStore(storeUrl: string) {
  const user = await currentUser();
  if (!user) redirect("/");
  if (user.privateMetadata.role !== "SELLER") redirect("/");

  const store = await db.store.findUnique({
    where: { url: storeUrl },
  });

  if (!store || store.userId !== user.id) {
    redirect("/dashboard/seller");
  }

  return { user, store };
}

export async function requireAdmin() {
  const user = await currentUser();
  if (!user || user.privateMetadata.role !== "ADMIN") redirect("/");
  return user;
}

export async function assertStoreOwner(storeUrl: string) {
  const user = await currentUser();
  if (!user) throw new Error("Unauthenticated.");
  if (user.privateMetadata.role !== "SELLER") {
    throw new Error(
      "Unauthorized Access: Seller Privileges Required for Entry."
    );
  }

  const store = await db.store.findUnique({
    where: { url: storeUrl },
  });

  if (!store) throw new Error("Store not found.");
  if (store.userId !== user.id) {
    throw new Error("You don't have permission to access this store.");
  }

  return { user, store };
}
