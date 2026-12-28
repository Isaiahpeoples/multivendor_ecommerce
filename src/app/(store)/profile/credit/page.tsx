import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Shopping credit",
};

export default function ProfileCreditPage() {
  return (
    <div className="bg-white py-4 px-6">
      <h1 className="text-lg mb-3 font-bold">Shopping credit</h1>
      <div className="border rounded-md p-6 mb-4">
        <div className="text-sm text-main-secondary">Available balance</div>
        <div className="text-3xl font-bold mt-1">$0.00</div>
      </div>
      <p className="text-main-secondary mb-4">
        This demo store does not issue shopping credit. Orders are paid with
        Stripe or PayPal, and completed payments appear in your payment history.
      </p>
      <div className="flex flex-wrap gap-4">
        <Link
          href="/profile/payment"
          className="text-orange-background underline"
        >
          View payment history
        </Link>
        <Link href="/browse" className="text-orange-background underline">
          Continue shopping
        </Link>
      </div>
    </div>
  );
}
