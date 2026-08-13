import { MainLayout } from "@/components/layout/main-layout";
import { HeroSection } from "@/components/homepage/hero-section";
import { TrustBadges } from "@/components/homepage/trust-badges";
import { ShopCategories } from "@/components/homepage/shop-categories";
import { FeaturedProducts } from "@/components/homepage/featured-products";
import { BestSellers } from "@/components/homepage/best-sellers";
import { SellYourCards } from "@/components/homepage/sell-your-cards";

export default function HomePage() {
  return (
    <MainLayout>
      <HeroSection />
      <TrustBadges />
      <ShopCategories />
      <FeaturedProducts />
      <BestSellers />
      <SellYourCards />
    </MainLayout>
  );
}
