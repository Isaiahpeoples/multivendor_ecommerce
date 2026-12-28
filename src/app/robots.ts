import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/dashboard/", "/checkout", "/profile/", "/api/"],
    },
    sitemap: "https://go-shop-store.com/sitemap.xml",
  };
}
