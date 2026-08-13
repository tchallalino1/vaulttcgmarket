import { Metadata } from "next";
import { CategoryPage } from "@/components/category/category-page";

export const metadata: Metadata = {
  title: "All Products - VaultTCGMarket",
  description: "Browse our complete collection of Pokemon cards, sealed products, graded cards, and accessories.",
};

export default function ProductsPage() {
  return <CategoryPage slug="pokemon" />;
}