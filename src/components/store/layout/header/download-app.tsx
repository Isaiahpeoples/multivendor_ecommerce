import Link from "next/link";
import { AppIcon } from "@/components/store/icons";

export default function DownloadApp() {
  return (
    <div className="relative group">
      <div className="flex h-11 items-center px-2 cursor-pointer">
        <span className="text-[32px]">
          <AppIcon />
        </span>
        <div className="ml-1">
          <b className="max-w-[90px] inline-block font-medium text-xs text-white">
            Shop GoShop online
          </b>
        </div>
      </div>
      <div className="absolute hidden top-0 group-hover:block cursor-pointer">
        <div className="relative mt-12 -ml-20 w-[300px] bg-white rounded-3xl text-main-primary pt-2 px-1 pb-6 z-50 shadow-lg">
          <div
            className="w-0 h-0 absolute -top-1.5 left-36 border-l-[10px] border-l-transparent
           border-b-[10px] border-white border-r-[10px] border-r-transparent"
          />
          <div className="py-3 px-4 break-words">
            <h3 className="font-bold text-[20px] text-main-primary m-0">
              Shop GoShop online
            </h3>
            <p className="mt-3 text-sm text-main-secondary leading-6">
              This demo store runs in the browser. Browse the catalog or open
              the Help Center for order questions.
            </p>
            <div className="mt-4 flex items-center gap-x-3 text-sm">
              <Link href="/browse" className="text-orange-background underline">
                Browse products
              </Link>
              <Link href="/faq" className="text-orange-background underline">
                Help Center
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
