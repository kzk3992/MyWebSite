import { ProductPage, productMetadata } from "@/app/(ja)/works/amishirube/product";

export const metadata = productMetadata("ja");

export default function AmishirubePage() {
  return <ProductPage lang="ja" />;
}
