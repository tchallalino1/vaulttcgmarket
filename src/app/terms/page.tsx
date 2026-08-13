import { Metadata } from "next";
import { MainLayout } from "@/components/layout/main-layout";
import { SITE_NAME } from "@/constants";
import { FileText } from "lucide-react";
import { BackToTop } from "./back-to-top";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `${SITE_NAME} terms of service - the rules and guidelines for using our website and services.`,
};

const sections = [
  {
    title: "1. Acceptance of Terms",
    content: `By accessing and using VaultTCGMarket, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our website or services.`,
  },
  {
    title: "2. Account Registration",
    content: `To access certain features, you must create an account. You agree to:
• Provide accurate, current, and complete information
• Maintain the security of your password
• Accept responsibility for all activities under your account
• Notify us immediately of any unauthorized use`,
  },
  {
    title: "3. Products & Pricing",
    content: `• All product descriptions, images, and prices are subject to change without notice
• We reserve the right to limit quantities and to refuse any order
• Prices are in USD and do not include applicable taxes unless stated
• We make every effort to display accurate colors, but we cannot guarantee your display will reflect actual colors`,
  },
  {
    title: "4. Orders & Payment",
    content: `• By placing an order, you are making an offer to purchase
• We reserve the right to accept or decline any order
• Payment must be received in full before shipment
• We accept Visa, Mastercard, Amex, Discover, PayPal, Apple Pay, and Google Pay
• You agree to provide current, complete, and accurate purchase information`,
  },
  {
    title: "5. Shipping & Delivery",
    content: `• We ship to the address provided at checkout
• Risk of loss transfers upon delivery to the carrier
• We are not responsible for delays caused by the carrier
• International customers are responsible for customs duties and taxes
• See our Shipping Policy for complete details`,
  },
  {
    title: "6. Returns & Refunds",
    content: `• Returns are accepted within 14 days of delivery
• Items must be in original condition and packaging
• See our Returns & Refunds policy for complete details
• Refunds are processed to the original payment method`,
  },
  {
    title: "7. Intellectual Property",
    content: `• All content on this site is owned by VaultTCGMarket or our licensors
• You may not reproduce, distribute, or create derivative works
• Pokemon is a trademark of The Pokemon Company
• We are not affiliated with The Pokemon Company or Nintendo`,
  },
  {
    title: "8. Prohibited Activities",
    content: `You agree not to:
• Use the site for any unlawful purpose
• Attempt to gain unauthorized access to any portion of the site
• Interfere with or disrupt the site or servers
• Use automated systems to access the site
• Resell products obtained through the site without authorization
• Engage in any fraud or deceptive practices`,
  },
  {
    title: "9. Limitation of Liability",
    content: `VaultTCGMarket shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from:
• Use of or inability to use the site
• Unauthorized access to your account
• Any third-party conduct or content
• Errors or omissions in any content

Our total liability shall not exceed the amount paid for the specific product in question.`,
  },
  {
    title: "10. Indemnification",
    content: `You agree to indemnify and hold VaultTCGMarket harmless from any claims, losses, or damages, including legal fees, arising from your use of the site or violation of these terms.`,
  },
  {
    title: "11. Governing Law",
    content: `These Terms shall be governed by and construed in accordance with the laws of the United States, without regard to conflict of law principles.`,
  },
  {
    title: "12. Changes to Terms",
    content: `We reserve the right to modify these terms at any time. Changes take effect upon posting to the site. Your continued use constitutes acceptance of the modified terms.`,
  },
  {
    title: "13. Severability",
    content: `If any provision of these terms is found to be unenforceable, the remaining provisions shall continue in effect.`,
  },
  {
    title: "14. Contact Information",
    content: `For questions about these Terms of Service, contact us:

Email: vaultpokemonn@gmail.com
Phone: +1 (385) 201-3024`,
  },
];

export default function TermsPage() {
  return (
    <MainLayout>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#1a1a2e] to-[#16213e] py-16">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#dc2626]" />
          <div className="absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-[#dc2626]" />
        </div>
        <div className="container mx-auto px-4 relative">
          <div className="flex items-center gap-3 mb-4">
            <FileText className="h-8 w-8 text-[#dc2626]" />
            <span className="text-sm font-bold uppercase tracking-widest text-[#dc2626]">
              Legal
            </span>
          </div>
          <h1 className="text-4xl font-black text-white md:text-5xl">Terms of Service</h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-300">
            Please read these terms carefully before using our website or services.
          </p>
          <p className="mt-2 text-sm text-gray-400">Last Updated: January 2024</p>
        </div>
      </section>

      {/* Content */}
      <section className="container mx-auto px-4 py-16">
        <div className="mx-auto max-w-3xl">
          <div className="space-y-8">
            {sections.map((section) => (
              <div key={section.title}>
                <h2 className="mb-3 text-xl font-black text-gray-900">{section.title}</h2>
                <div className="whitespace-pre-line text-sm leading-relaxed text-gray-600">
                  {section.content}
                </div>
              </div>
            ))}
          </div>

          {/* Back to top */}
          <div className="mt-12 border-t border-gray-200 pt-8 text-center">
            <BackToTop />
          </div>
        </div>
      </section>
    </MainLayout>
  );
}