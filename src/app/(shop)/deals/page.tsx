import { Metadata } from "next";
import { CategoryPage } from "@/components/category/category-page";

export const metadata: Metadata = {
  title: "Deals - VaultTCGMarket",
  description: "Don't miss out on our special offers and discounts on Pokemon cards and products.",
};

export default function DealsPage() {
  return <CategoryPage slug="deals" />;
}