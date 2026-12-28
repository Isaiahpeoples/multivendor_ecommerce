import StatCard from "@/components/dashboard/stat-card";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getAdminDashboardData } from "@/queries/dashboard";
import { format } from "date-fns";
import {
  DollarSign,
  Package,
  ShoppingBag,
  Store,
  Users,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Admin dashboard",
};

const money = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);

export default async function AdminDashboardPage() {
  const data = await getAdminDashboardData();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Admin dashboard</h1>
          <p className="text-muted-foreground">
            Review marketplace activity, pending stores, and recent orders.
          </p>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="outline">
            <Link href="/dashboard/admin/stores">Manage stores</Link>
          </Button>
          <Button asChild>
            <Link href="/dashboard/admin/categories">Manage catalog</Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <StatCard
          title="Revenue"
          value={money(data.revenue)}
          hint="Paid orders"
          icon={<DollarSign className="h-4 w-4 text-muted-foreground" />}
        />
        <StatCard
          title="Orders"
          value={data.orderCount}
          icon={<ShoppingBag className="h-4 w-4 text-muted-foreground" />}
        />
        <StatCard
          title="Stores"
          value={data.storeCount}
          hint={`${data.pendingStoreCount} pending approval`}
          icon={<Store className="h-4 w-4 text-muted-foreground" />}
        />
        <StatCard
          title="Products"
          value={data.productCount}
          icon={<Package className="h-4 w-4 text-muted-foreground" />}
        />
        <StatCard
          title="Users"
          value={data.userCount}
          icon={<Users className="h-4 w-4 text-muted-foreground" />}
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Pending store applications</CardTitle>
            <CardDescription>
              Approve a store to unlock the seller dashboard for that owner.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {data.pendingStores.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No stores are waiting for review.
              </p>
            ) : (
              data.pendingStores.map((store) => (
                <div
                  key={store.id}
                  className="flex items-start justify-between gap-4 border-b pb-3 last:border-0 last:pb-0"
                >
                  <div>
                    <p className="font-medium">{store.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {store.user.name} · {store.email}
                    </p>
                  </div>
                  <p className="text-xs text-muted-foreground whitespace-nowrap">
                    {format(store.createdAt, "MMM d, yyyy")}
                  </p>
                </div>
              ))
            )}
            <Button asChild variant="outline" className="w-full">
              <Link href="/dashboard/admin/stores">Open store review</Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent orders</CardTitle>
            <CardDescription>
              Latest marketplace orders across all stores.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {data.recentOrders.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No orders have been placed yet.
              </p>
            ) : (
              data.recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex items-start justify-between gap-4 border-b pb-3 last:border-0 last:pb-0"
                >
                  <div>
                    <p className="font-medium">{order.user.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {order.paymentStatus} · {order.orderStatus}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{money(order.total)}</p>
                    <p className="text-xs text-muted-foreground">
                      {format(order.createdAt, "MMM d, yyyy")}
                    </p>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
