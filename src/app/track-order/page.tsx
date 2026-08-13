"use client";

import { useState } from "react";
import { MainLayout } from "@/components/layout/main-layout";
import { Search, Package, Truck, CheckCircle, MapPin, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";

const sampleTracking = {
  orderNumber: "VTG-2024-1234",
  status: "shipped",
  estimatedDelivery: "January 15, 2024",
  carrier: "USPS Priority Mail",
  trackingNumber: "9400111899223100001234",
  steps: [
    { label: "Order Placed", date: "Jan 10, 2024", time: "2:30 PM", complete: true },
    { label: "Processing", date: "Jan 10, 2024", time: "4:15 PM", complete: true },
    { label: "Shipped", date: "Jan 11, 2024", time: "9:00 AM", complete: true },
    { label: "In Transit", date: "Jan 12, 2024", time: "6:45 PM", complete: true },
    { label: "Out for Delivery", date: "", time: "", complete: false },
    { label: "Delivered", date: "", time: "", complete: false },
  ],
};

export default function TrackOrderPage() {
  const [orderNumber, setOrderNumber] = useState("");
  const [email, setEmail] = useState("");
  const [showTracking, setShowTracking] = useState(false);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    setShowTracking(true);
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
            <Package className="h-8 w-8 text-[#dc2626]" />
            <span className="text-sm font-bold uppercase tracking-widest text-[#dc2626]">
              Track Order
            </span>
          </div>
          <h1 className="text-4xl font-black text-white md:text-5xl">
            Where&apos;s Your <span className="text-[#dc2626]">Order?</span>
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-300">
            Enter your order number and email to track your package in real-time.
          </p>
        </div>
      </section>

      {/* Track Form */}
      <section className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-2xl">
          <form onSubmit={handleTrack} className="rounded-2xl border border-gray-200 bg-white p-8 shadow-lg">
            <h2 className="mb-6 text-2xl font-black text-gray-900">Track Your Order</h2>
            <div className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Order Number
                </label>
                <Input
                  type="text"
                  placeholder="e.g., VTG-2024-1234"
                  value={orderNumber}
                  onChange={(e) => setOrderNumber(e.target.value)}
                  required
                  className="h-12"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Email Address
                </label>
                <Input
                  type="email"
                  placeholder="The email used for your order"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-12"
                />
              </div>
              <Button type="submit" size="lg" className="w-full bg-[#dc2626] text-white hover:bg-[#b91c1c]">
                <Search className="mr-2 h-5 w-5" />
                Track Order
              </Button>
            </div>
            <p className="mt-4 text-center text-xs text-gray-500">
              You can find your order number in your confirmation email or account dashboard.
            </p>
          </form>
        </div>
      </section>

      {/* Tracking Result */}
      {showTracking && (
        <section className="container mx-auto px-4 pb-12">
          <div className="mx-auto max-w-2xl">
            {/* Order Info */}
            <div className="mb-6 rounded-2xl border border-gray-200 bg-white p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{sampleTracking.orderNumber}</h3>
                  <p className="text-sm text-gray-500">{sampleTracking.carrier}</p>
                </div>
                <div className="text-right">
                  <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
                    <Truck className="h-4 w-4" />
                    Shipped
                  </span>
                  <p className="mt-1 text-sm text-gray-500">
                    Est. delivery: {sampleTracking.estimatedDelivery}
                  </p>
                </div>
              </div>
            </div>

            {/* Tracking Steps */}
            <div className="rounded-2xl border border-gray-200 bg-white p-6">
              <h3 className="mb-6 text-lg font-bold text-gray-900">Tracking History</h3>
              <div className="space-y-0">
                {sampleTracking.steps.map((step, i) => (
                  <div key={step.label} className="relative flex gap-4">
                    {/* Line */}
                    {i < sampleTracking.steps.length - 1 && (
                      <div
                        className={`absolute left-5 top-10 h-full w-0.5 ${
                          step.complete ? "bg-[#dc2626]" : "bg-gray-200"
                        }`}
                      />
                    )}
                    {/* Dot */}
                    <div
                      className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                        step.complete
                          ? "bg-[#dc2626] text-white"
                          : "border-2 border-gray-300 bg-white text-gray-400"
                      }`}
                    >
                      {step.complete ? (
                        <CheckCircle className="h-5 w-5" />
                      ) : (
                        i + 1
                      )}
                    </div>
                    {/* Content */}
                    <div className="flex-1 pb-8">
                      <p className={`font-semibold ${step.complete ? "text-gray-900" : "text-gray-400"}`}>
                        {step.label}
                      </p>
                      {step.date && (
                        <p className="text-sm text-gray-500">
                          {step.date} at {step.time}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Help */}
            <div className="mt-6 rounded-2xl bg-gray-50 p-6 text-center">
              <p className="text-sm text-gray-600">
                Questions about your order?{" "}
                <Link href="/contact" className="font-semibold text-[#dc2626] hover:underline">
                  Contact Support
                </Link>
              </p>
            </div>
          </div>
        </section>
      )}

      {/* No Order Help */}
      {!showTracking && (
        <section className="bg-gray-50 py-12">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="mb-4 text-2xl font-black text-gray-900">Don&apos;t Have an Order Number?</h2>
              <p className="mb-6 text-gray-500">
                Check your confirmation email for the order number, or log in to your account to view your orders.
              </p>
              <div className="flex items-center justify-center gap-4">
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1a1a2e] px-6 py-3 text-sm font-bold text-white hover:bg-[#16213e]"
                >
                  My Account
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-6 py-3 text-sm font-bold text-gray-900 hover:bg-gray-50"
                >
                  Contact Support
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}
    </MainLayout>
  );
}