"use client";
// React, Next.js
import { Dispatch, SetStateAction } from "react";
import Image from "next/image";

// Image zoom
import ImageZoom from "react-image-zooom";

// Utils
import { cn } from "@/lib/utils";

export default function ProductSwiper({
  images,
  activeImage,
  setActiveImage,
}: {
  images: { url: string }[];
  activeImage: { url: string } | null;
  setActiveImage: Dispatch<SetStateAction<{ url: string } | null>>;
}) {
  // If no images are provided, exit early and don't render anything
  if (!images) return;

  // Queries

  return (
    <div className="relative w-full lg:w-[320px] xl:w-[400px] lg:max-w-[34vw]">
      <div className="relative w-full flex flex-col-reverse lg:flex-row gap-2">
        {/* Thumbnails */}
        <div className="flex flex-wrap lg:flex-col gap-3">
          {images.map((img) => (
            <div
              key={img.url}
              className={cn(
                "w-16 h-16 rounded-md grid place-items-center overflow-hidden border border-gray-100 cursor-pointer transition-all duration-75 ease-in",
                {
                  "border-main-primary": activeImage
                    ? activeImage.url === img.url
                    : false,
                }
              )}
              onMouseEnter={() => setActiveImage(img)}
            >
              <Image
                src={img.url}
                alt="Product thumbnail"
                width={80}
                height={80}
                className="h-full w-full object-cover rounded-md"
              />
            </div>
          ))}
        </div>
        {/* Image view */}
        <div className="product-gallery-main relative rounded-lg overflow-hidden flex flex-grow bg-[#f7f7f7]">
          <ImageZoom
            src={activeImage ? activeImage.url : ""}
            zoom={200}
            className="!w-full rounded-lg"
          />
        </div>
      </div>
    </div>
  );
}
