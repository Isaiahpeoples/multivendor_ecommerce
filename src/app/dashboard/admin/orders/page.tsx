import DataTable from "@/components/ui/data-table";
import { getAdminOrders } from "@/queries/dashboard";
import type { Metadata } from "next";
import { columns } from "./columns";

export const metadata: Metadata = {
  title: "Admin orders",
};

export default async function AdminOrdersPage() {
  const orders = await getAdminOrders();

  return (
    <DataTable
      filterValue="id"
      data={orders}
      columns={columns}
      searchPlaceholder="Search order by id..."
    />
  );
}
