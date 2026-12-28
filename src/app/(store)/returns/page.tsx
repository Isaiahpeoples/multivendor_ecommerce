import InfoPage from "@/components/store/info-page";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Returns & exchanges",
  description: "Learn how returns and exchanges work on GoShop.",
};

export default function ReturnsPage() {
  return (
    <InfoPage
      title="Returns and exchanges"
      description="Each store sets its own return window. Most GoShop stores accept returns within 30 days of delivery."
    >
      <p>
        If an item arrives damaged, incorrect, or not as described, open the
        order in{" "}
        <Link href="/profile/orders" className="text-orange-background underline">
          My Orders
        </Link>{" "}
        and contact the store through the order details.
      </p>
      <p>
        Refunds are issued to the original payment method after the seller
        confirms the return. Shipping fees may be non-refundable unless the
        return is caused by a seller error.
      </p>
    </InfoPage>
  );
}
