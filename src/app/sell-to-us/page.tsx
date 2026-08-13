"use client";

import { useState } from "react";
import { MainLayout } from "@/components/layout/main-layout";
import { SITE_NAME } from "@/constants";
import {
  DollarSign,
  Send,
  CheckCircle,
  Package,
  Truck,
  CreditCard,
  Star,
  Shield,
  Clock,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Link from "next/link";

const steps = [
  {
    icon: Send,
    title: "Submit Your List",
    description: "Fill out the form below with details about the cards you want to sell.",
  },
  {
    icon: DollarSign,
    title: "Get an Offer",
    description: "We'll review your collection and send you a competitive offer within 24 hours.",
  },
  {
    icon: Truck,
    title: "Ship Your Cards",
    description: "Once you accept, we'll send you a prepaid shipping label. Ship your cards to us for free.",
  },
  {
    icon: CreditCard,
    title: "Get Paid",
    description: "We'll pay you within 24 hours of verifying your cards via PayPal, Venmo, or store credit.",
  },
];

const conditions = [
  { label: "Near Mint", multiplier: "100%", color: "text-green-600" },
  { label: "Lightly Played", multiplier: "85%", color: "text-blue-600" },
  { label: "Moderately Played", multiplier: "70%", color: "text-yellow-600" },
  { label: "Heavily Played", multiplier: "50%", color: "text-orange-600" },
  { label: "Damaged", multiplier: "30%", color: "text-red-600" },
];

const faqs = [
  {
    q: "What types of cards do you buy?",
    a: "We buy all Pokemon TCG cards including singles, sealed products, graded cards, and complete collections. We're especially interested in vintage cards, chase cards, and high-value items.",
  },
  {
    q: "Do I need to sort my cards before sending?",
    a: "No need to sort! Just package them securely and we'll handle the sorting and grading. However, if you have a detailed list, it helps us give you a faster offer.",
  },
  {
    q: "How is my offer calculated?",
    a: "We base our offers on current market values, card condition, rarity, and demand. We use real-time pricing data from TCGPlayer, eBay, and other marketplaces to ensure fair offers.",
  },
  {
    q: "Is there a minimum order size?",
    a: "No minimum! Whether you have 1 card or 10,000 cards, we're happy to make you an offer.",
  },
  {
    q: "How do I ship my cards?",
    a: "We provide a prepaid shipping label for all accepted offers. Just pack your cards securely in a box and drop them off at your nearest shipping location.",
  },
];

export default function SellToUsPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    cardList: "",
    condition: "",
    notes: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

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
            <DollarSign className="h-8 w-8 text-[#dc2626]" />
            <span className="text-sm font-bold uppercase tracking-widest text-[#dc2626]">
              Sell To Us
            </span>
          </div>
          <h1 className="text-4xl font-black text-white md:text-5xl">
            Turn Your Cards Into <span className="text-[#dc2626]">Cash</span>
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-300">
            Got Pokemon cards you want to sell? We pay top dollar for collections of all sizes.
            Get a fair offer within 24 hours.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white py-12 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {[
              { value: "10,000+", label: "Cards Purchased" },
              { value: "24hrs", label: "Offer Response" },
              { value: "100%", label: "Free Shipping" },
              { value: "4.9/5", label: "Seller Rating" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-black text-[#dc2626]">{stat.value}</p>
                <p className="mt-1 text-sm text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="container mx-auto px-4 py-16">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-black text-gray-900">How It Works</h2>
          <p className="mt-2 text-gray-500">Four simple steps to sell your cards</p>
        </div>
        <div className="grid gap-8 md:grid-cols-4">
          {steps.map((step, i) => (
            <div key={step.title} className="relative text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#dc2626] to-[#b91c1c] text-white">
                <step.icon className="h-8 w-8" />
              </div>
              <div className="mb-2 text-sm font-bold text-gray-400">Step {i + 1}</div>
              <h3 className="mb-2 text-lg font-bold text-gray-900">{step.title}</h3>
              <p className="text-sm text-gray-500">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Submission Form */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl">
            {isSubmitted ? (
              <div className="rounded-2xl border border-green-200 bg-white p-8 text-center shadow-lg">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
                <h2 className="mb-2 text-2xl font-black text-gray-900">Submission Received!</h2>
                <p className="text-gray-500">
                  We&apos;ll review your collection and get back to you with an offer within 24 hours.
                  Check your email for a confirmation.
                </p>
                <Link
                  href="/"
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#dc2626] px-8 py-3 text-sm font-bold text-white hover:bg-[#b91c1c]"
                >
                  Back to Home
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-gray-200 bg-white p-8 shadow-lg"
              >
                <h2 className="mb-2 text-2xl font-black text-gray-900">Submit Your Collection</h2>
                <p className="mb-6 text-gray-500">
                  Tell us about the cards you want to sell and we&apos;ll send you an offer.
                </p>
                <div className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        className="mt-1"
                      />
                    </div>
                  </div>
                  <div>
                    <Label>Estimated Condition of Collection</Label>
                    <Select
                      value={formData.condition}
                      onValueChange={(value) => setFormData({ ...formData, condition: value })}
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select condition" />
                      </SelectTrigger>
                      <SelectContent>
                        {conditions.map((c) => (
                          <SelectItem key={c.label} value={c.label}>
                            {c.label} ({c.multiplier} market value)
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="cardList">Card List or Description</Label>
                    <Textarea
                      id="cardList"
                      rows={6}
                      placeholder="List your cards, describe your collection, or tell us what you have. Include set names, card names, and quantities if possible."
                      value={formData.cardList}
                      onChange={(e) => setFormData({ ...formData, cardList: e.target.value })}
                      required
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="notes">Additional Notes</Label>
                    <Textarea
                      id="notes"
                      rows={3}
                      placeholder="Any other details about your collection..."
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="mt-1"
                    />
                  </div>
                  <Button type="submit" size="lg" className="w-full bg-[#dc2626] text-white hover:bg-[#b91c1c]">
                    <Send className="mr-2 h-5 w-5" />
                    Submit for Offer
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Why Sell To Us */}
      <section className="container mx-auto px-4 py-16">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-black text-gray-900">Why Sell To {SITE_NAME}?</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              icon: DollarSign,
              title: "Top Dollar Offers",
              description: "We offer competitive prices based on real-time market data. Our offers are among the highest in the industry.",
            },
            {
              icon: Clock,
              title: "Fast Payment",
              description: "Get paid within 24 hours of us verifying your cards. No waiting weeks for your money.",
            },
            {
              icon: Shield,
              title: "Trusted & Secure",
              description: "We've bought thousands of collections. Your cards are insured during shipping and handled with care.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-gray-200 bg-white p-6 transition-all hover:border-[#dc2626] hover:shadow-lg"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#dc2626]/10 text-[#dc2626]">
                <item.icon className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-lg font-bold text-gray-900">{item.title}</h3>
              <p className="text-sm text-gray-500">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-8 text-center text-3xl font-black text-gray-900">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <div key={faq.q} className="rounded-xl border border-gray-200 bg-white p-6">
                  <h3 className="font-bold text-gray-900">{faq.q}</h3>
                  <p className="mt-2 text-sm text-gray-600">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}