import InfoPage from "@/components/store/info-page";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Feedback",
  description: "Send feedback about shopping or selling on GoShop.",
};

export default function FeedbackPage() {
  return (
    <InfoPage
      title="Feedback"
      description="Tell us what is working and what should be improved."
    >
      <p>
        For order help, visit{" "}
        <Link href="/contact" className="text-orange-background underline">
          Contact
        </Link>{" "}
        or open{" "}
        <Link href="/profile/orders" className="text-orange-background underline">
          My Orders
        </Link>{" "}
        after signing in.
      </p>
      <p>
        Seller questions can start from{" "}
        <Link href="/seller/apply" className="text-orange-background underline">
          Become a Seller
        </Link>
        . Product and checkout issues are easiest to reproduce with the product
        link and the steps you took.
      </p>
    </InfoPage>
  );
}
