import Link from "next/link";

export default function ProfileMessagesPage() {
  return (
    <div className="bg-white py-4 px-6">
      <h1 className="text-lg mb-3 font-bold">Messages</h1>
      <p className="text-main-secondary mb-4">
        You have no conversations yet. Order updates and seller replies will
        appear here.
      </p>
      <Link href="/profile/orders" className="text-orange-background underline">
        View your orders
      </Link>
    </div>
  );
}
