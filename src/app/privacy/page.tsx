import { Metadata } from "next";
import { MainLayout } from "@/components/layout/main-layout";
import { SITE_NAME } from "@/constants";
import { Shield } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `${SITE_NAME} privacy policy - how we collect, use, and protect your personal information.`,
};

const sections = [
  {
    title: "Information We Collect",
    content: `When you visit VaultTCGMarket, we automatically collect certain information about your device, including your web browser, IP address, time zone, and some cookies. Additionally, when you browse the site, we collect information about the individual web pages or products that you view, what websites or search terms referred you to the site, and how you interact with the site.

We collect personal information that you voluntarily provide when you:
• Create an account (name, email, password)
• Make a purchase (billing address, shipping address, payment information)
• Contact us (email address, message content)
• Subscribe to our newsletter (email address)
• Submit a sell-to-us request (name, email, card details)`,
  },
  {
    title: "How We Use Your Information",
    content: `We use the personal information we collect to:
• Process and fulfill your orders
• Communicate with you about orders, products, and services
• Provide customer support
• Send you marketing communications (with your consent)
• Improve our website and services
• Prevent fraud and ensure security
• Comply with legal obligations`,
  },
  {
    title: "Information Sharing",
    content: `We do not sell your personal information to third parties. We may share your information with:
• Payment processors (Stripe, PayPal) to process transactions
• Shipping carriers (USPS, FedEx, UPS) to deliver orders
• Email service providers to send transactional and marketing emails
• Analytics providers to understand how our site is used
• Law enforcement when required by law`,
  },
  {
    title: "Cookies & Tracking",
    content: `We use cookies and similar tracking technologies to:
• Remember your preferences and login status
• Analyze site traffic and usage patterns
• Provide personalized content and recommendations
• Serve relevant advertisements

You can control cookies through your browser settings. Disabling cookies may affect site functionality.`,
  },
  {
    title: "Data Security",
    content: `We implement industry-standard security measures to protect your personal information:
• SSL/TLS encryption for all data transmission
• Secure payment processing (PCI DSS compliant)
• Regular security audits and updates
• Limited access to personal data on a need-to-know basis

While we strive to protect your information, no method of transmission over the Internet is 100% secure.`,
  },
  {
    title: "Your Rights",
    content: `You have the right to:
• Access the personal information we hold about you
• Request correction of inaccurate data
• Request deletion of your personal data
• Opt out of marketing communications
• Export your data in a portable format
• Lodge a complaint with a supervisory authority

To exercise these rights, contact us at vaultpokemonn@gmail.com.`,
  },
  {
    title: "Data Retention",
    content: `We retain your personal information for as long as your account is active or as needed to provide services. We may retain certain information as required by law or for legitimate business purposes, such as fraud prevention.`,
  },
  {
    title: "Children's Privacy",
    content: `VaultTCGMarket is not intended for individuals under the age of 13. We do not knowingly collect personal information from children. If you believe a child has provided us with personal information, please contact us immediately.`,
  },
  {
    title: "Changes to This Policy",
    content: `We may update this privacy policy from time to time. We will notify you of any material changes by posting the new policy on this page and updating the "Last Updated" date.`,
  },
  {
    title: "Contact Us",
    content: `If you have any questions about this privacy policy or our data practices, please contact us:

Email: vaultpokemonn@gmail.com
Phone: +1 (385) 201-3024

We will respond to your inquiry within 30 days.`,
  },
];

export default function PrivacyPage() {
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
            <Shield className="h-8 w-8 text-[#dc2626]" />
            <span className="text-sm font-bold uppercase tracking-widest text-[#dc2626]">
              Legal
            </span>
          </div>
          <h1 className="text-4xl font-black text-white md:text-5xl">Privacy Policy</h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-300">
            Your privacy is important to us. This policy explains how we collect, use, and protect your information.
          </p>
          <p className="mt-2 text-sm text-gray-400">Last Updated: January 2024</p>
        </div>
      </section>

      {/* Content */}
      <section className="container mx-auto px-4 py-16">
        <div className="mx-auto max-w-3xl">
          <div className="prose prose-lg max-w-none">
            <div className="mb-8 rounded-xl border border-blue-200 bg-blue-50 p-6">
              <p className="text-sm text-blue-800">
                <strong>Summary:</strong> We collect only the information necessary to provide our services. We never sell your data. We use industry-standard security to protect your information.
              </p>
            </div>

            <div className="space-y-8">
              {sections.map((section) => (
                <div key={section.title}>
                  <h2 className="mb-3 text-2xl font-black text-gray-900">{section.title}</h2>
                  <div className="whitespace-pre-line text-sm leading-relaxed text-gray-600">
                    {section.content}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}