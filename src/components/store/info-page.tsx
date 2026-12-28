import CategoriesHeader from "@/components/store/layout/categories-header/categories-header";
import Footer from "@/components/store/layout/footer/footer";
import Header from "@/components/store/layout/header/header";
import { ReactNode } from "react";

export default function InfoPage({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <>
      <Header />
      <CategoriesHeader />
      <div className="bg-[#f5f5f5] min-h-[70vh]">
        <div className="max-w-[960px] mx-auto px-4 py-10">
          <div className="bg-white rounded-md p-6 md:p-10 space-y-4">
            <h1 className="text-3xl font-bold text-[#222]">{title}</h1>
            {description ? (
              <p className="text-main-secondary leading-7">{description}</p>
            ) : null}
            <div className="space-y-4 text-[#222] leading-7">{children}</div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
