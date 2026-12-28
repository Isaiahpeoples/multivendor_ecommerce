"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useToast } from "@/components/ui/use-toast";
import { useModal } from "@/providers/modal-provider";
import { CopyPlus, FilePenLine, MoreHorizontal, Trash } from "lucide-react";
import { deleteProduct } from "@/queries/product";
import { ColumnDef } from "@tanstack/react-table";
import { StoreProductType } from "@/lib/types";
import Link from "next/link";

export const columns: ColumnDef<StoreProductType>[] = [
  {
    accessorKey: "image",
    header: "",
    cell: ({ row }) => {
      const variant = row.original.variants[0];
      const image = variant?.images[0]?.url || variant?.variantImage;
      return image ? (
        <Image
          src={image}
          alt={row.original.name}
          width={64}
          height={64}
          className="h-16 w-16 rounded-md object-cover"
        />
      ) : (
        <div className="h-16 w-16 rounded-md bg-muted" />
      );
    },
  },
  {
    accessorKey: "name",
    header: "Product",
    cell: ({ row }) => {
      const variant = row.original.variants[0];
      return (
        <div className="space-y-1">
          <p className="font-semibold capitalize">{row.original.name}</p>
          <p className="text-sm text-muted-foreground">
            {row.original.variants.length} variant
            {row.original.variants.length === 1 ? "" : "s"}
          </p>
          {variant ? (
            <Link
              href={`/dashboard/seller/stores/${row.original.store.url}/products/${row.original.id}/variants/${variant.id}`}
              className="inline-flex items-center gap-1 text-sm underline"
            >
              <FilePenLine className="h-3.5 w-3.5" />
              Edit
            </Link>
          ) : null}
        </div>
      );
    },
  },
  {
    accessorKey: "category",
    header: "Category",
    cell: ({ row }) => <span>{row.original.category.name}</span>,
  },
  {
    accessorKey: "subCategory",
    header: "SubCategory",
    cell: ({ row }) => <span>{row.original.subCategory.name}</span>,
  },
  {
    accessorKey: "offerTag",
    header: "Offer",
    cell: ({ row }) => {
      const offerTag = row.original.offerTag;
      return <span>{offerTag ? offerTag.name : "-"}</span>;
    },
  },
  {
    accessorKey: "brand",
    header: "Brand",
    cell: ({ row }) => <span>{row.original.brand}</span>,
  },
  {
    accessorKey: "stock",
    header: "Stock",
    cell: ({ row }) => {
      const quantity = row.original.variants.reduce(
        (sum, variant) =>
          sum +
          variant.sizes.reduce((sizeSum, size) => sizeSum + size.quantity, 0),
        0
      );
      return <span>{quantity}</span>;
    },
  },
  {
    accessorKey: "new-variant",
    header: "",
    cell: ({ row }) => (
      <Link
        href={`/dashboard/seller/stores/${row.original.store.url}/products/${row.original.id}/variants/new`}
        aria-label={`Add variant to ${row.original.name}`}
      >
        <CopyPlus className="hover:text-blue-200" />
      </Link>
    ),
  },
  {
    id: "actions",
    cell: ({ row }) => <CellActions productId={row.original.id} />,
  },
];

const CellActions = ({ productId }: { productId: string }) => {
  const { setClose } = useModal();
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  if (!productId) return null;

  return (
    <AlertDialog>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="h-8 w-8 p-0">
            <span className="sr-only">Open menu</span>
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>Actions</DropdownMenuLabel>
          <AlertDialogTrigger asChild>
            <DropdownMenuItem className="flex gap-2">
              <Trash size={15} /> Delete product
            </DropdownMenuItem>
          </AlertDialogTrigger>
        </DropdownMenuContent>
      </DropdownMenu>
      <AlertDialogContent className="max-w-lg">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-left">
            Are you absolutely sure?
          </AlertDialogTitle>
          <AlertDialogDescription className="text-left">
            This action cannot be undone. This will permanently delete the
            product and remove the data from the servers.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="flex items-center">
          <AlertDialogCancel className="mb-2">Cancel</AlertDialogCancel>
          <AlertDialogAction
            disabled={loading}
            className="bg-destructive hover:bg-destructive mb-2 text-white"
            onClick={async () => {
              setLoading(true);
              await deleteProduct(productId);
              toast({
                title: "Deleted product",
                description: "The product has been deleted.",
              });
              setLoading(false);
              router.refresh();
              setClose();
            }}
          >
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
