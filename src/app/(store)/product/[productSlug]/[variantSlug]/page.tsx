import { redirect } from "next/navigation";

export default function ProductVariantRedirect({
  params,
  searchParams,
}: {
  params: { productSlug: string; variantSlug: string };
  searchParams: { size?: string };
}) {
  const sizeQuery = searchParams.size
    ? `&size=${encodeURIComponent(searchParams.size)}`
    : "";

  redirect(
    `/product/${params.productSlug}?variant=${encodeURIComponent(
      params.variantSlug
    )}${sizeQuery}`
  );
}
