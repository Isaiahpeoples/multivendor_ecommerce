import { redirect } from "next/navigation";

export default function BecomeSellerRedirect() {
  redirect("/seller/apply");
}
