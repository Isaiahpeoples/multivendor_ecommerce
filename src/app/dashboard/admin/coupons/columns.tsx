"use client";

import { ColumnDef } from "@tanstack/react-table";
import { getTimeUntil } from "@/lib/utils";

export type AdminCouponRow = {
  id: string;
  code: string;
  discount: number;
  startDate: string;
  endDate: string;
  store: { name: string; url: string };
};

export const columns: ColumnDef<AdminCouponRow>[] = [
  {
    accessorKey: "code",
    header: "Code",
    cell: ({ row }) => <span>{row.original.code}</span>,
  },
  {
    accessorKey: "store",
    header: "Store",
    cell: ({ row }) => <span>{row.original.store.name}</span>,
  },
  {
    accessorKey: "discount",
    header: "Discount",
    cell: ({ row }) => <span>{row.original.discount}%</span>,
  },
  {
    accessorKey: "startDate",
    header: "Starts",
    cell: ({ row }) => (
      <span>{new Date(row.original.startDate).toDateString()}</span>
    ),
  },
  {
    accessorKey: "endDate",
    header: "Ends",
    cell: ({ row }) => (
      <span>{new Date(row.original.endDate).toDateString()}</span>
    ),
  },
  {
    accessorKey: "timeLeft",
    header: "Time left",
    cell: ({ row }) => {
      const { days, hours } = getTimeUntil(row.original.endDate);
      return (
        <span>
          {days} days and {hours} hours
        </span>
      );
    },
  },
];
