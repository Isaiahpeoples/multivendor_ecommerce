import Header from "@/components/store/layout/header/header";
import CategoriesHeader from "@/components/store/layout/categories-header/categories-header";
import Footer from "@/components/store/layout/footer/footer";
import { getAvailableCoupons } from "@/queries/coupon";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Coupons",
  description: "Active GoShop coupon codes you can apply at checkout.",
};

export default async function CouponsPage() {
  const coupons = await getAvailableCoupons();

  return (
    <>
      <Header />
      <CategoriesHeader />
      <div className="bg-[#e3e3e3] min-h-[60vh]">
        <div className="max-w-[960px] mx-auto p-4">
          <div className="bg-white rounded-md p-6">
            <h1 className="text-2xl font-bold text-main-primary">Coupons</h1>
            <p className="text-main-secondary mt-2 mb-6">
              Copy a code and apply it at checkout. Each coupon discounts items
              from the store that issued it.
            </p>
            {coupons.length === 0 ? (
              <div className="border rounded-md p-6 text-main-secondary">
                No active coupons are available right now. Check back soon for
                the next offer.
              </div>
            ) : (
              <div className="grid gap-3">
                {coupons.map((coupon) => (
                  <div
                    key={coupon.id}
                    className="border rounded-md p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                  >
                    <div>
                      <div className="text-lg font-bold tracking-wide">
                        {coupon.code}
                      </div>
                      <div className="text-sm text-main-secondary">
                        {coupon.discount}% off items from{" "}
                        <Link
                          href={`/store/${coupon.store.url}`}
                          className="text-orange-background underline"
                        >
                          {coupon.store.name}
                        </Link>
                      </div>
                      <div className="text-xs text-main-secondary mt-1">
                        Valid through {coupon.endDate.replace("T", " ")}
                      </div>
                    </div>
                    <Link
                      href="/browse?offer=flash-deals"
                      className="text-sm text-orange-background underline"
                    >
                      Shop timed deals
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
