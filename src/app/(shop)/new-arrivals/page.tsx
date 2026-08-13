import { Metadata } from "next";
import { CategoryPage } from "@/components/category/category-page";

export const metadata: Metadata = {
  title: "New Arrivals - VaultTCGMarket",
  description: "Check out the latest additions to our Pokemon card collection.",
};

export default function NewArrivalsPage() {
  return <CategoryPage slug="new-arrivals" />;
}