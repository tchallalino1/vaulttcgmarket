import { Metadata } from "next";
import { ProductPage } from "@/components/product/product-page";

export const metadata: Metadata = {
  title: "Product",
};

export default function Page() {
  return <ProductPage />;
}
