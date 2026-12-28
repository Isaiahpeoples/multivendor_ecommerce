import { SubCategory } from "@prisma/client";
import Link from "next/link";

export default function Links({ subs }: { subs: SubCategory[] }) {
  return (
    <div className="grid md:grid-cols-3 gap-4 mt-5 text-sm">
      <div className="space-y-4">
        <h1 className="text-lg font-bold">Find it Fast</h1>
        <ul className="flex flex-col gap-y-1">
          {subs.map((sub) => (
            <li key={sub.id}>
              <Link
                href={`/browse?subCategory=${sub.url}`}
                className="hover:underline"
              >
                {sub.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="space-y-4 md:mt-10">
        <ul className="flex flex-col gap-y-1">
          {footer_links.slice(0, 6).map((link) => (
            <li key={link.title}>
              <Link href={link.link} className="hover:underline">
                {link.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="space-y-4">
        <h1 className="text-lg font-bold">Customer care</h1>
        <ul className="flex flex-col gap-y-1">
          {footer_links.slice(6).map((link) => (
            <li key={link.title}>
              <Link href={link.link} className="hover:underline">
                {link.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const footer_links = [
  {
    title: "About",
    link: "/about",
  },
  {
    title: "Contact",
    link: "/contact",
  },
  {
    title: "Wishlist",
    link: "/profile/wishlist",
  },
  {
    title: "Browse",
    link: "/browse",
  },
  {
    title: "FAQ",
    link: "/faq",
  },
  {
    title: "Store Directory",
    link: "/stores",
  },
  {
    title: "My Account",
    link: "/profile",
  },
  {
    title: "Track your Order",
    link: "/profile/orders",
  },
  {
    title: "Customer Service",
    link: "/contact",
  },
  {
    title: "Returns/Exchange",
    link: "/returns",
  },
  {
    title: "FAQs",
    link: "/faq",
  },
  {
    title: "Product Support",
    link: "/faq",
  },
  {
    title: "Coupons",
    link: "/coupons",
  },
];
