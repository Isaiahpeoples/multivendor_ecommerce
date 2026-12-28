import StoreDetails from "@/components/dashboard/forms/store-details";
import { requireOwnedStore } from "@/lib/store-access";

export default async function SellerStoreSettingsPage({
  params,
}: {
  params: { storeUrl: string };
}) {
  const { store } = await requireOwnedStore(params.storeUrl);
  return (
    <div>
      <StoreDetails data={store} />
    </div>
  );
}
