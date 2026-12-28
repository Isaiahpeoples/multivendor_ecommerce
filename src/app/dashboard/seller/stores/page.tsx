import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { currentUser } from "@clerk/nextjs/server";
import { db } from "@/lib/db";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function SellerStoresPage() {
  const user = await currentUser();
  if (!user) redirect("/");

  const stores = await db.store.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
  });

  if (stores.length === 0) {
    redirect("/dashboard/seller/stores/new");
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Your stores</h1>
          <p className="text-muted-foreground">
            Open a store dashboard or create another store.
          </p>
        </div>
        <Button asChild>
          <Link href="/dashboard/seller/stores/new">Create store</Link>
        </Button>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {stores.map((store) => (
          <Card key={store.id}>
            <CardHeader>
              <CardTitle>{store.name}</CardTitle>
              <CardDescription>
                {store.status.toLowerCase()} · /{store.url}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="outline">
                <Link href={`/dashboard/seller/stores/${store.url}`}>
                  Open dashboard
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
