import InfoPage from "@/components/store/info-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How GoShop handles account, order, and payment information.",
};

export default function PrivacyPage() {
  return (
    <InfoPage
      title="Legal and privacy"
      description="GoShop uses account, order, and payment data to operate the marketplace."
    >
      <p>
        Authentication is handled by Clerk. Payment details are processed by
        Stripe or PayPal and are not stored as full card numbers on GoShop
        servers.
      </p>
      <p>
        Order history, shipping addresses, wishlist items, and reviews are saved
        so you can manage purchases across visits. Sellers can see the order
        information needed to fulfill purchases from their store.
      </p>
      <p>
        This demo environment is for product presentation. Do not enter real
        payment cards unless you are using designated test credentials.
      </p>
    </InfoPage>
  );
}
