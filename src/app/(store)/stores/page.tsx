import CategoriesHeader from "@/components/store/layout/categories-header/categories-header";
import Footer from "@/components/store/layout/footer/footer";
import Header from "@/components/store/layout/header/header";
import { getActiveStores } from "@/queries/store";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Store directory",
  description: "Browse active stores selling on GoShop.",
};

export default async function StoresPage() {
  const stores = await getActiveStores();

  return (
    <>
      <Header />
      <CategoriesHeader />
      <div className="bg-[#f5f5f5] min-h-[70vh]">
        <div className="max-w-[1200px] mx-auto px-4 py-10">
          <h1 className="text-3xl font-bold text-[#222] mb-2">Store directory</h1>
          <p className="text-main-secondary mb-8">
            Browse independent stores currently selling on GoShop.
          </p>
          {stores.length === 0 ? (
            <div className="bg-white rounded-md p-8 text-center">
              No active stores are available yet.
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {stores.map((store) => (
                <Link
                  key={store.id}
                  href={`/store/${store.url}`}
                  className="bg-white rounded-md overflow-hidden border border-transparent hover:border-border"
                >
                  <div className="relative h-32 bg-slate-100">
                    {store.cover ? (
                      <Image
                        src={store.cover}
                        alt={`${store.name} cover`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    ) : null}
                  </div>
                  <div className="p-4 flex gap-3">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden bg-slate-100 shrink-0">
                      {store.logo ? (
                        <Image
                          src={store.logo}
                          alt={store.name}
                          fill
                          className="object-cover"
                          sizes="48px"
                        />
                      ) : null}
                    </div>
                    <div>
                      <h2 className="font-semibold">{store.name}</h2>
                      <p className="text-sm text-main-secondary line-clamp-2">
                        {store.description}
                      </p>
                      <p className="text-xs text-main-secondary mt-2">
                        {store._count.products} products ·{" "}
                        {store.averageRating.toFixed(1)} rating
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
