"use client";

import { useState } from "react";
import { Metadata } from "next";
import { MainLayout } from "@/components/layout/main-layout";
import { SITE_NAME } from "@/constants";
import { HelpCircle, Search, ChevronDown, ChevronUp, MessageCircle, Phone, Mail } from "lucide-react";

const faqCategories = [
  {
    category: "Orders & Shipping",
    icon: "📦",
    questions: [
      {
        q: "How long does shipping take?",
        a: "Standard shipping takes 5-7 business days within the US. Express shipping (2-3 days) and overnight shipping are also available at checkout.",
      },
      {
        q: "Do you offer free shipping?",
        a: "Yes! We offer free standard shipping on all domestic orders over $50. No promo code needed.",
      },
      {
        q: "Can I track my order?",
        a: "Absolutely! Once your order ships, you'll receive a tracking number via email. You can also check your order status in your account dashboard.",
      },
      {
        q: "Do you ship internationally?",
        a: "Yes, we ship to over 50 countries worldwide. International shipping rates and delivery times vary by destination.",
      },
      {
        q: "When do orders ship?",
        a: "Orders placed before 2:00 PM EST on business days ship the same day. Orders placed after 2:00 PM or on weekends ship the next business day.",
      },
    ],
  },
  {
    category: "Cards & Products",
    icon: "🃏",
    questions: [
      {
        q: "Are the cards authentic?",
        a: "100% yes. Every card we sell is sourced from authorized distributors and verified for authenticity. We never sell reproductions or fakes.",
      },
      {
        q: "What condition are the cards in?",
        a: "We grade all cards using industry-standard conditions: Near Mint, Lightly Played, Moderately Played, and Heavily Played. Each listing clearly states the condition.",
      },
      {
        q: "Do you sell sealed products?",
        a: "Yes! We carry booster boxes, elite trainer boxes, blister packs, and more from current and past Pokemon TCG sets.",
      },
      {
        q: "How do you determine card condition?",
        a: "Our trained team inspects every card for surface scratches, edge wear, centering, and corner damage. We use professional grading standards.",
      },
      {
        q: "Do you buy cards from customers?",
        a: "Yes! We buy Pokemon cards in any condition. Visit our Sell To Us page for more information on how to sell your collection.",
      },
    ],
  },
  {
    category: "Returns & Refunds",
    icon: "🔄",
    questions: [
      {
        q: "What is your return policy?",
        a: "We offer 14-day returns on most items. Cards must be in their original condition and packaging. Contact us to initiate a return.",
      },
      {
        q: "How do I start a return?",
        a: "Email us at vaultpokemonn@gmail.com with your order number and reason for return. We'll send you a return authorization and instructions.",
      },
      {
        q: "When will I get my refund?",
        a: "Refunds are processed within 3-5 business days of receiving your return. The refund will appear on your original payment method within 5-10 business days.",
      },
      {
        q: "Do you offer exchanges?",
        a: "Yes! If you'd like a different card instead of a refund, let us know and we'll arrange an exchange.",
      },
    ],
  },
  {
    category: "Account & Payment",
    icon: "💳",
    questions: [
      {
        q: "What payment methods do you accept?",
        a: "We accept all major credit cards (Visa, Mastercard, Amex, Discover), PayPal, Apple Pay, and Google Pay.",
      },
      {
        q: "Do I need an account to order?",
        a: "No, you can check out as a guest. However, creating an account lets you track orders, save your wishlist, and get exclusive deals.",
      },
      {
        q: "Is my payment information secure?",
        a: "Absolutely. We use industry-standard SSL encryption and never store your full credit card number. All payments are processed through secure payment processors.",
      },
      {
        q: "Can I use multiple payment methods?",
        a: "Currently, we only accept one payment method per order. We're working on adding split payment functionality in the future.",
      },
    ],
  },
  {
    category: "Selling Your Cards",
    icon: "💰",
    questions: [
      {
        q: "How do I sell my cards to VaultTCG?",
        a: "Visit our Sell To Us page, fill out the form with details about your collection, and we'll send you an offer within 24 hours.",
      },
      {
        q: "What condition do cards need to be in?",
        a: "We buy cards in any condition, from Near Mint to Heavily Played. Even damaged cards have value! We'll give you a fair price based on condition.",
      },
      {
        q: "How do I ship my cards to you?",
        a: "Once you accept our offer, we'll send you a prepaid shipping label. Just pack your cards securely and drop them off at your nearest shipping location.",
      },
      {
        q: "How do I get paid?",
        a: "We offer payment via PayPal, Venmo, or store credit (with a 10% bonus). Payment is sent within 24 hours of verifying your cards.",
      },
    ],
  },
];

export default function FAQPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedQuestion, setExpandedQuestion] = useState<string | null>(null);

  const allQuestions = faqCategories.flatMap((cat) =>
    cat.questions.map((q) => ({ ...q, category: cat.category }))
  );

  const filteredQuestions = searchQuery
    ? allQuestions.filter(
        (q) =>
          q.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
          q.a.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : null;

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
            <HelpCircle className="h-8 w-8 text-[#dc2626]" />
            <span className="text-sm font-bold uppercase tracking-widest text-[#dc2626]">
              Help Center
            </span>
          </div>
          <h1 className="text-4xl font-black text-white md:text-5xl">
            Frequently Asked <span className="text-[#dc2626]">Questions</span>
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-300">
            Everything you need to know about VaultTCGMarket. Can&apos;t find what you&apos;re looking for? Contact our support team.
          </p>

          {/* Search */}
          <div className="mt-8 max-w-xl">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search for answers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-white/20 bg-white/10 py-4 pl-12 pr-4 text-white placeholder:text-gray-400 focus:border-[#dc2626] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Search Results */}
      {filteredQuestions && (
        <section className="container mx-auto px-4 py-12">
          <h2 className="mb-6 text-2xl font-black text-gray-900">
            Search Results ({filteredQuestions.length})
          </h2>
          {filteredQuestions.length === 0 ? (
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-8 text-center">
              <p className="text-gray-500">No results found. Try a different search term.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredQuestions.map((item) => (
                <div
                  key={item.q}
                  className="rounded-xl border border-gray-200 bg-white"
                >
                  <button
                    onClick={() =>
                      setExpandedQuestion(
                        expandedQuestion === item.q ? null : item.q
                      )
                    }
                    className="flex w-full items-center justify-between p-4 text-left"
                  >
                    <div>
                      <span className="text-xs font-bold uppercase text-[#dc2626]">
                        {item.category}
                      </span>
                      <h3 className="mt-1 font-bold text-gray-900">{item.q}</h3>
                    </div>
                    {expandedQuestion === item.q ? (
                      <ChevronUp className="h-5 w-5 shrink-0 text-gray-400" />
                    ) : (
                      <ChevronDown className="h-5 w-5 shrink-0 text-gray-400" />
                    )}
                  </button>
                  {expandedQuestion === item.q && (
                    <div className="border-t border-gray-100 px-4 pb-4 pt-3">
                      <p className="text-sm text-gray-600">{item.a}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* FAQ Categories */}
      {!filteredQuestions && (
        <section className="container mx-auto px-4 py-12">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {faqCategories.map((cat) => (
              <div
                key={cat.category}
                className="rounded-2xl border border-gray-200 bg-white p-6"
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="text-3xl">{cat.icon}</span>
                  <h2 className="text-xl font-black text-gray-900">{cat.category}</h2>
                </div>
                <div className="space-y-3">
                  {cat.questions.map((item) => (
                    <div
                      key={item.q}
                      className="rounded-lg border border-gray-100 bg-gray-50 p-3"
                    >
                      <h3 className="text-sm font-semibold text-gray-900">{item.q}</h3>
                      <p className="mt-1 text-xs text-gray-500 line-clamp-2">{item.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Contact Support */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-black text-gray-900">Still Have Questions?</h2>
          <p className="mt-3 text-gray-500">
            Our support team is here to help. Reach out and we&apos;ll get back to you within 24 hours.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="mailto:vaultpokemonn@gmail.com"
              className="inline-flex items-center gap-2 rounded-xl bg-[#dc2626] px-8 py-3 text-sm font-bold text-white hover:bg-[#b91c1c]"
            >
              <Mail className="h-4 w-4" />
              Email Us
            </a>
            <a
              href="tel:+13852013024"
              className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-8 py-3 text-sm font-bold text-gray-900 hover:bg-gray-50"
            >
              <Phone className="h-4 w-4" />
              +1 (385) 201-3024
            </a>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}