"use client";

import { ColumnDef } from "@tanstack/react-table";
import Image from "next/image";
import Link from "next/link";

export type InventoryRow = {
  id: string;
  size: string;
  quantity: number;
  price: number;
  productId: string;
  productName: string;
  variantId: string;
  variantName: string;
  sku: string;
  image: string;
  storeUrl: string;
};

export const columns: ColumnDef<InventoryRow>[] = [
  {
    accessorKey: "image",
    header: "",
    cell: ({ row }) =>
      row.original.image ? (
        <Image
          src={row.original.image}
          alt={row.original.productName}
          width={56}
          height={56}
          className="h-14 w-14 rounded-md object-cover"
        />
      ) : (
        <div className="h-14 w-14 rounded-md bg-muted" />
      ),
  },
  {
    accessorKey: "productName",
    header: "Product",
    cell: ({ row }) => (
      <div>
        <p className="font-medium">{row.original.productName}</p>
        <p className="text-sm text-muted-foreground">
          {row.original.variantName}
        </p>
      </div>
    ),
  },
  {
    accessorKey: "sku",
    header: "SKU",
    cell: ({ row }) => <span>{row.original.sku || "-"}</span>,
  },
  {
    accessorKey: "size",
    header: "Size",
    cell: ({ row }) => <span>{row.original.size}</span>,
  },
  {
    accessorKey: "quantity",
    header: "Stock",
    cell: ({ row }) => (
      <span
        className={
          row.original.quantity <= 5 ? "font-semibold text-red-600" : undefined
        }
      >
        {row.original.quantity}
      </span>
    ),
  },
  {
    accessorKey: "price",
    header: "Price",
    cell: ({ row }) => <span>${row.original.price.toFixed(2)}</span>,
  },
  {
    id: "edit",
    header: "",
    cell: ({ row }) => (
      <Link
        href={`/dashboard/seller/stores/${row.original.storeUrl}/products/${row.original.productId}/variants/${row.original.variantId}`}
        className="underline"
      >
        Edit
      </Link>
    ),
  },
];
