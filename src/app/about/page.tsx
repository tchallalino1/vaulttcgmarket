import { Metadata } from "next";
import { MainLayout } from "@/components/layout/main-layout";
import { SITE_NAME } from "@/constants";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn more about ${SITE_NAME} - your premier destination for authentic Pokemon cards.`,
};

export default function AboutPage() {
  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-3xl">
          <h1 className="mb-8 text-4xl font-bold">About {SITE_NAME}</h1>

          <div className="prose prose-lg max-w-none space-y-6 text-muted-foreground">
            <p>
              Welcome to VaultTCGMarket, your premier destination for authentic
              Pokemon trading cards. We are passionate about bringing you the
              highest quality products at competitive prices.
            </p>

            <h2 className="text-2xl font-bold text-foreground">Our Mission</h2>
            <p>
              Our mission is to provide collectors and players with a trusted
              marketplace where they can buy and sell Pokemon cards with
              confidence. Every card we sell is verified for authenticity and
              condition.
            </p>

            <h2 className="text-2xl font-bold text-foreground">Why Choose Us?</h2>
            <ul className="list-inside list-disc space-y-2">
              <li>100% authentic cards sourced directly from authorized distributors</li>
              <li>Professional grading and condition assessment</li>
              <li>Fast and secure shipping worldwide</li>
              <li>Excellent customer service and support</li>
              <li>Competitive pricing and regular deals</li>
            </ul>

            <h2 className="text-2xl font-bold text-foreground">Our Team</h2>
            <p>
              Our team consists of lifelong Pokemon enthusiasts who understand the
              passion and dedication that goes into building a collection. We are
              committed to providing the best possible experience for our
              customers.
            </p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
