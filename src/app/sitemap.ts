import { db } from "@/lib/db";
import type { MetadataRoute } from "next";

const baseUrl = "https://go-shop-store.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, stores] = await Promise.all([
    db.product.findMany({
      where: { store: { status: "ACTIVE" } },
      select: { slug: true, updatedAt: true },
    }),
    db.store.findMany({
      where: { status: "ACTIVE" },
      select: { url: true, updatedAt: true },
    }),
  ]);

  return [
    { url: baseUrl, lastModified: new Date() },
    { url: `${baseUrl}/browse`, lastModified: new Date() },
    { url: `${baseUrl}/stores`, lastModified: new Date() },
    { url: `${baseUrl}/about`, lastModified: new Date() },
    { url: `${baseUrl}/faq`, lastModified: new Date() },
    { url: `${baseUrl}/contact`, lastModified: new Date() },
    ...products.map((product) => ({
      url: `${baseUrl}/product/${product.slug}`,
      lastModified: product.updatedAt,
    })),
    ...stores.map((store) => ({
      url: `${baseUrl}/store/${store.url}`,
      lastModified: store.updatedAt,
    })),
  ];
}
