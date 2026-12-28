import InfoPage from "@/components/store/info-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn how GoShop connects buyers with independent sellers in one marketplace.",
};

export default function AboutPage() {
  return (
    <InfoPage
      title="About GoShop"
      description="GoShop is a multi-vendor marketplace where independent stores sell fashion, electronics, home goods, and more."
    >
      <p>
        Shoppers can browse by category, compare offers, save items to a
        wishlist, and check out with Stripe or PayPal. Sellers manage products,
        shipping, coupons, and orders from a dedicated dashboard. Admins review
        store applications and keep the catalog organized.
      </p>
      <p>
        This site is a live product demo. Catalog data, pricing, and store
        details are sample marketplace content used to show the full buyer,
        seller, and admin experience.
      </p>
    </InfoPage>
  );
}
