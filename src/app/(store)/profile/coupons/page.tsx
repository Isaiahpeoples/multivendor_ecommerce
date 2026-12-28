import { getAvailableCoupons } from "@/queries/coupon";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Coupons",
};

export default async function ProfileCouponsPage() {
  const coupons = await getAvailableCoupons();

  return (
    <div className="bg-white py-4 px-6">
      <h1 className="text-lg mb-3 font-bold">Coupons</h1>
      <p className="text-main-secondary mb-4">
        Copy a code and apply it at checkout. Each coupon only discounts items
        from the store that issued it.
      </p>
      {coupons.length === 0 ? (
        <div className="border rounded-md p-6 text-main-secondary">
          No active coupons are available right now. Check back after sellers
          publish a new offer.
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
                href="/checkout"
                className="text-sm text-orange-background underline"
              >
                Apply in cart
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
