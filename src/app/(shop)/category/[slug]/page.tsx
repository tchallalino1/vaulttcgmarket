import { Metadata } from "next";
import { CategoryPage } from "@/components/category/category-page";

const categoryTitles: Record<string, string> = {
  singles: "Singles",
  "booster-boxes": "Booster Boxes",
  "booster-packs": "Booster Packs",
  "elite-trainer-boxes": "Elite Trainer Boxes",
  "sealed-products": "Sealed Products",
  "graded-cards": "Graded Cards",
  accessories: "Accessories",
  pokemon: "Pokemon",
};

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const title = categoryTitles[params.slug] || "Products";
  return {
    title: `${title} - VaultTCGMarket`,
    description: `Browse our collection of authentic Pokemon ${title.toLowerCase()}.`,
  };
}

export default function CategorySlugPage({ params }: { params: { slug: string } }) {
  return <CategoryPage slug={params.slug} />;
}