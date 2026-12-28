import DataTable from "@/components/ui/data-table";
import { getStoreInventory } from "@/queries/dashboard";
import type { Metadata } from "next";
import { columns } from "./columns";

export const metadata: Metadata = {
  title: "Inventory",
};

export default async function SellerInventoryPage({
  params,
}: {
  params: { storeUrl: string };
}) {
  const inventory = await getStoreInventory(params.storeUrl);

  return (
    <DataTable
      filterValue="productName"
      data={inventory}
      columns={columns}
      searchPlaceholder="Search product name..."
    />
  );
}
