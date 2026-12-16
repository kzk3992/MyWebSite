import { ProductPage, productMetadata } from "@/app/(ja)/works/amishirube/product";

export const metadata = productMetadata("zh-Hant");

export default function AmishirubePage() {
  return <ProductPage lang="zh-Hant" />;
}
