import InfoPage from "@/components/store/info-page";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Help Center",
  description: "Answers to common questions about shopping and selling on GoShop.",
};

const faqs = [
  {
    question: "How do I place an order?",
    answer:
      "Add items to your cart, sign in, choose a shipping address, and pay with Stripe or PayPal.",
  },
  {
    question: "How do I track an order?",
    answer:
      "Sign in and open My Orders. Each order shows payment status and fulfillment progress.",
  },
  {
    question: "Can I return an item?",
    answer:
      "Most stores offer a 30-day return window. Check the return policy on the product page before you buy.",
  },
  {
    question: "How do I become a seller?",
    answer:
      "Create an account, submit the seller application, and wait for admin approval. After approval, the seller dashboard becomes available.",
  },
  {
    question: "How does search work?",
    answer:
      "Use the header search box for suggestions, or open Browse to filter by category, price, size, color, and offer.",
  },
];

export default function FaqPage() {
  return (
    <InfoPage
      title="Help Center"
      description="Quick answers for shopping, orders, returns, and selling on GoShop."
    >
      <div className="space-y-6">
        {faqs.map((item) => (
          <section key={item.question} className="space-y-2">
            <h2 className="text-lg font-semibold">{item.question}</h2>
            <p className="text-main-secondary">{item.answer}</p>
          </section>
        ))}
      </div>
      <p>
        Still need help? Visit the{" "}
        <Link href="/contact" className="text-orange-background underline">
          contact page
        </Link>
        .
      </p>
    </InfoPage>
  );
}
