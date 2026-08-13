import { Metadata } from "next";
import { MainLayout } from "@/components/layout/main-layout";
import { SITE_NAME } from "@/constants";
import { RotateCcw, AlertTriangle, CheckCircle, Clock, Mail, ArrowRight } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Returns & Refunds",
  description: `${SITE_NAME} returns and refund policy - hassle-free returns for your peace of mind.`,
};

const returnSteps = [
  {
    step: "1",
    title: "Contact Us",
    description: "Email us at vaultpokemonn@gmail.com within 14 days of receiving your order with your order number and reason for return.",
    icon: Mail,
  },
  {
    step: "2",
    title: "Get Approval",
    description: "Our team will review your request and send you a return authorization number and shipping instructions within 24 hours.",
    icon: CheckCircle,
  },
  {
    step: "3",
    title: "Ship It Back",
    description: "Pack the items securely and ship them back using the provided instructions. Include your return authorization number on the package.",
    icon: RotateCcw,
  },
  {
    step: "4",
    title: "Get Refunded",
    description: "Once we receive and inspect your return, we'll process your refund within 3-5 business days to your original payment method.",
    icon: CheckCircle,
  },
];

const conditions = [
  {
    eligible: true,
    title: "Damaged or Defective",
    description: "Cards that arrived damaged, in wrong condition, or defective are eligible for full refund or replacement.",
  },
  {
    eligible: true,
    title: "Wrong Item Received",
    description: "If you received a different card than what you ordered, we'll send the correct item or issue a full refund.",
  },
  {
    eligible: true,
    title: "Item Not as Described",
    description: "If the card condition doesn't match the listing, you're eligible for a return within 14 days.",
  },
  {
    eligible: false,
    title: "Changed Your Mind",
    description: "Returns for buyer's remorse are accepted within 14 days, but original shipping costs are non-refundable.",
  },
  {
    eligible: false,
    title: "Opened/Played Cards",
    description: "Cards that have been removed from protective packaging or show signs of play are not eligible for return.",
  },
];

export default function ReturnsPage() {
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
            <RotateCcw className="h-8 w-8 text-[#dc2626]" />
            <span className="text-sm font-bold uppercase tracking-widest text-[#dc2626]">
              Returns & Refunds
            </span>
          </div>
          <h1 className="text-4xl font-black text-white md:text-5xl">
            Easy <span className="text-[#dc2626]">Returns</span>
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-300">
            We stand behind every card we sell. If you&apos;re not completely satisfied,
            our hassle-free return process has you covered.
          </p>
        </div>
      </section>

      {/* Return Policy Highlights */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: "14-Day Returns",
              description: "Return any item within 14 days of delivery for a full refund or exchange.",
              color: "from-green-500 to-green-600",
            },
            {
              title: "Free Returns",
              description: "We cover return shipping for damaged, defective, or incorrectly shipped items.",
              color: "from-blue-500 to-blue-600",
            },
            {
              title: "Fast Refunds",
              description: "Refunds are processed within 3-5 business days of receiving your return.",
              color: "from-purple-500 to-purple-600",
            },
          ].map((item) => (
            <div
              key={item.title}
              className={`rounded-2xl bg-gradient-to-br ${item.color} p-6 text-white`}
            >
              <h3 className="text-xl font-bold">{item.title}</h3>
              <p className="mt-2 text-sm text-white/90">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-black text-gray-900">How to Return an Item</h2>
            <p className="mt-2 text-gray-500">Follow these simple steps</p>
          </div>
          <div className="grid gap-8 md:grid-cols-4">
            {returnSteps.map((step, i) => (
              <div key={step.step} className="relative text-center">
                {i < returnSteps.length - 1 && (
                  <div className="absolute right-0 top-8 hidden h-0.5 w-full bg-gray-200 md:block" />
                )}
                <div className="relative mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#dc2626] text-xl font-black text-white">
                  {step.step}
                </div>
                <h3 className="mb-2 text-lg font-bold text-gray-900">{step.title}</h3>
                <p className="text-sm text-gray-500">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Eligible & Not Eligible */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid gap-8 md:grid-cols-2">
          {/* Eligible */}
          <div>
            <h2 className="mb-6 text-2xl font-black text-gray-900 flex items-center gap-2">
              <CheckCircle className="h-6 w-6 text-green-600" />
              Eligible for Return
            </h2>
            <div className="space-y-4">
              {conditions
                .filter((c) => c.eligible)
                .map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-green-200 bg-green-50 p-4"
                  >
                    <h3 className="font-bold text-gray-900">{item.title}</h3>
                    <p className="mt-1 text-sm text-gray-600">{item.description}</p>
                  </div>
                ))}
            </div>
          </div>

          {/* Not Eligible */}
          <div>
            <h2 className="mb-6 text-2xl font-black text-gray-900 flex items-center gap-2">
              <AlertTriangle className="h-6 w-6 text-orange-600" />
              Not Eligible for Return
            </h2>
            <div className="space-y-4">
              {conditions
                .filter((c) => !c.eligible)
                .map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-orange-200 bg-orange-50 p-4"
                  >
                    <h3 className="font-bold text-gray-900">{item.title}</h3>
                    <p className="mt-1 text-sm text-gray-600">{item.description}</p>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </section>

      {/* Refund Timeline */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-8 text-center text-3xl font-black text-gray-900">
              Refund Timeline
            </h2>
            <div className="space-y-4">
              {[
                { time: "Day 1-2", event: "Return received at our facility", status: "complete" },
                { time: "Day 2-3", event: "Card inspection and verification", status: "complete" },
                { time: "Day 3-5", event: "Refund processed to original payment", status: "processing" },
                { time: "Day 5-10", event: "Refund appears on your statement", status: "pending" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-4"
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white ${
                      item.status === "complete"
                        ? "bg-green-500"
                        : item.status === "processing"
                          ? "bg-blue-500"
                          : "bg-gray-400"
                    }`}
                  >
                    {i + 1}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">{item.event}</p>
                    <p className="text-sm text-gray-500">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-[#1a1a2e] to-[#16213e] py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-black text-white">Need to Start a Return?</h2>
          <p className="mt-3 text-gray-300">
            Contact our support team and we&apos;ll guide you through the process.
          </p>
          <div className="mt-6 flex items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-[#dc2626] px-8 py-3 text-sm font-bold text-white hover:bg-[#b91c1c]"
            >
              Contact Us
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="mailto:vaultpokemonn@gmail.com"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-8 py-3 text-sm font-bold text-white hover:bg-white/10"
            >
              <Mail className="h-4 w-4" />
              vaultpokemonn@gmail.com
            </a>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}