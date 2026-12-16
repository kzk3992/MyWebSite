import { ProductPage, productMetadata } from "@/app/(ja)/works/amishirube/product";

export const metadata = productMetadata("en");

export default function AmishirubePage() {
  return <ProductPage lang="en" />;
}
