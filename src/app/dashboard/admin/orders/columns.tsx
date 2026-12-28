"use client";

import { ColumnDef } from "@tanstack/react-table";
import PaymentStatusTag from "@/components/shared/payment-status";
import { PaymentStatus } from "@/lib/types";

export type AdminOrderRow = {
  id: string;
  total: number;
  status: string;
  store: { name: string; url: string };
  order: {
    paymentStatus: string;
    user: { name: string; email: string };
  };
};

export const columns: ColumnDef<AdminOrderRow>[] = [
  {
    accessorKey: "id",
    header: "Order",
    cell: ({ row }) => <span className="font-mono text-xs">{row.original.id}</span>,
  },
  {
    accessorKey: "store",
    header: "Store",
    cell: ({ row }) => <span>{row.original.store.name}</span>,
  },
  {
    accessorKey: "customer",
    header: "Customer",
    cell: ({ row }) => <span>{row.original.order.user.name}</span>,
  },
  {
    accessorKey: "paymentStatus",
    header: "Payment",
    cell: ({ row }) => (
      <PaymentStatusTag
        status={row.original.order.paymentStatus as PaymentStatus}
        isTable
      />
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <span>{row.original.status}</span>,
  },
  {
    accessorKey: "total",
    header: "Total",
    cell: ({ row }) => <span>${row.original.total.toFixed(2)}</span>,
  },
];
