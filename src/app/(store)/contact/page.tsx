import InfoPage from "@/components/store/info-page";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get help with orders, selling, and account questions on GoShop.",
};

export default function ContactPage() {
  return (
    <InfoPage
      title="Contact"
      description="Need help with an order, a return, or selling on GoShop? Start here."
    >
      <p>
        For order questions, open{" "}
        <Link href="/profile/orders" className="text-orange-background underline">
          My Orders
        </Link>{" "}
        after signing in. You can review payment status, shipping progress, and
        order details from that page.
      </p>
      <p>
        To sell on GoShop, submit a store application from{" "}
        <Link href="/seller/apply" className="text-orange-background underline">
          Become a Seller
        </Link>
        . An admin reviews each application before the store goes live.
      </p>
      <p>
        For demo support, use the account menu or visit the{" "}
        <Link href="/faq" className="text-orange-background underline">
          Help Center
        </Link>
        .
      </p>
    </InfoPage>
  );
}
