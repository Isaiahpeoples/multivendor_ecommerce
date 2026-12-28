import { Headset } from "lucide-react";
import Link from "next/link";

export default function Contact() {
  return (
    <div className="flex flex-col gap-y-5">
      <div className="space-y-2">
        <div className="flex items-center gap-x-6">
          <Headset className="scale-[190%] stroke-slate-400" />
          <div className="flex flex-col">
            <span className="text-[#59645f] text-sm">
              Need help with an order or a store?
            </span>
            <Link href="/faq" className="text-xl hover:underline">
              Visit the Help Center
            </Link>
          </div>
        </div>
      </div>
      <div className="flex flex-col">
        <b>Contact Info</b>
        <span className="text-sm">
          Demo marketplace support is available from the{" "}
          <Link href="/contact" className="underline">
            Contact
          </Link>{" "}
          and{" "}
          <Link href="/faq" className="underline">
            Help Center
          </Link>{" "}
          pages.
        </span>
      </div>
    </div>
  );
}
