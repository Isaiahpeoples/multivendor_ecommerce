import { cn } from "@/lib/utils";
import { OfferTag } from "@prisma/client";
import Link from "next/link";

export default function OfferTagsLinks({
  offerTags,
  open,
}: {
  offerTags: OfferTag[];
  open: boolean;
}) {
  return (
    <div className="relative w-full min-w-0">
      <div
        className={cn(
          "flex items-center overflow-x-auto whitespace-nowrap xl:-translate-x-6 transition-all duration-100 ease-in-out",
          {
            "!translate-x-0": open,
          }
        )}
      >
        {offerTags.map((tag, i) => (
          <Link
            key={tag.id}
            href={`/browse?offer=${tag.url}`}
            className={cn(
              "font-bold text-center text-white px-4 leading-10 rounded-[20px] hover:bg-[#ffffff33]",
              {
                "text-orange-background": i === 0,
              }
            )}
          >
            {tag.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
