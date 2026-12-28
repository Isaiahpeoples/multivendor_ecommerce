import StatCard from "@/components/dashboard/stat-card";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getSellerDashboardData } from "@/queries/dashboard";
import { format } from "date-fns";
import { DollarSign, Package, ShoppingBag, TriangleAlert } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Seller dashboard",
};

const money = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);

export default async function SellerStorePage({
  params,
}: {
  params: { storeUrl: string };
}) {
  let data;
  try {
    data = await getSellerDashboardData(params.storeUrl);
  } catch {
    redirect("/");
  }
  const base = `/dashboard/seller/stores/${params.storeUrl}`;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold">{data.store.name}</h1>
          <p className="text-muted-foreground">
            Store status: {data.store.status.toLowerCase()} · Track sales,
            inventory, and recent orders.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild variant="outline">
            <Link href={`${base}/products`}>Products</Link>
          </Button>
          <Button asChild>
            <Link href={`${base}/orders`}>Orders</Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Revenue"
          value={money(data.revenue)}
          hint="Paid store orders"
          icon={<DollarSign className="h-4 w-4 text-muted-foreground" />}
        />
        <StatCard
          title="Orders"
          value={data.orderCount}
          hint={`${data.pendingOrderCount} need attention`}
          icon={<ShoppingBag className="h-4 w-4 text-muted-foreground" />}
        />
        <StatCard
          title="Products"
          value={data.productCount}
          icon={<Package className="h-4 w-4 text-muted-foreground" />}
        />
        <StatCard
          title="Low stock"
          value={data.lowStockSizes.length}
          hint="Sizes with 5 or fewer units"
          icon={<TriangleAlert className="h-4 w-4 text-muted-foreground" />}
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent orders</CardTitle>
            <CardDescription>
              Latest orders placed with this store.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {data.recentOrders.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                This store has no orders yet.
              </p>
            ) : (
              data.recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex items-start justify-between gap-4 border-b pb-3 last:border-0 last:pb-0"
                >
                  <div>
                    <p className="font-medium">{order.order.user.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {order.order.paymentStatus} · {order.status}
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
            <Button asChild variant="outline" className="w-full">
              <Link href={`${base}/orders`}>View all orders</Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Low stock</CardTitle>
            <CardDescription>
              Restock these sizes before they sell out.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {data.lowStockSizes.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                All listed sizes have more than 5 units in stock.
              </p>
            ) : (
              data.lowStockSizes.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start justify-between gap-4 border-b pb-3 last:border-0 last:pb-0"
                >
                  <div>
                    <p className="font-medium">
                      {item.productVariant.product.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {item.productVariant.variantName} · Size {item.size}
                    </p>
                  </div>
                  <p className="font-medium">{item.quantity} left</p>
                </div>
              ))
            )}
            <Button asChild variant="outline" className="w-full">
              <Link href={`${base}/products`}>Manage products</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
