import DataTable from "@/components/ui/data-table";
import { getAdminCoupons } from "@/queries/dashboard";
import type { Metadata } from "next";
import { columns } from "./columns";

export const metadata: Metadata = {
  title: "Admin coupons",
};

export default async function AdminCouponsPage() {
  const coupons = await getAdminCoupons();

  return (
    <DataTable
      filterValue="code"
      data={coupons}
      columns={columns}
      searchPlaceholder="Search coupon code..."
    />
  );
}
