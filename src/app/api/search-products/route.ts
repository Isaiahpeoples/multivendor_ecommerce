import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("search")?.trim();

  if (!q) {
    return NextResponse.json(
      { message: "Invalid search query" },
      { status: 400 }
    );
  }

  try {
    const products = await db.product.findMany({
      where: {
        store: { status: "ACTIVE" },
        OR: [
          { name: { contains: q } },
          { brand: { contains: q } },
          { description: { contains: q } },
          {
            variants: {
              some: {
                OR: [
                  { variantName: { contains: q } },
                  { keywords: { contains: q } },
                  { sku: { contains: q } },
                ],
              },
            },
          },
        ],
      },
      take: 8,
      include: {
        variants: {
          take: 3,
          include: {
            images: {
              orderBy: { order: "asc" },
              take: 1,
            },
          },
        },
      },
    });

    const results = products
      .flatMap((product) =>
        product.variants.map((variant) => ({
          name: `${product.name} · ${variant.variantName}`,
          link: `/product/${product.slug}?variant=${variant.slug}`,
          image:
            variant.images[0]?.url ||
            variant.variantImage ||
            "/assets/images/no_image.png",
        }))
      )
      .slice(0, 8);

    return NextResponse.json(results);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Search failed";
    return NextResponse.json({ message }, { status: 500 });
  }
}
