import { Metadata } from "next";
import { MainLayout } from "@/components/layout/main-layout";
import { SITE_NAME } from "@/constants";
import { Truck, Clock, Globe, Shield, Package, CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Shipping Policy",
  description: `${SITE_NAME} shipping policy - fast, reliable delivery for all your Pokemon card orders.`,
};

const shippingOptions = [
  {
    name: "Standard Shipping",
    time: "5-7 Business Days",
    price: "Free on orders over $50",
    description: "USPS First Class or Priority Mail with tracking",
    icon: Package,
  },
  {
    name: "Express Shipping",
    time: "2-3 Business Days",
    price: "$9.99",
    description: "USPS Priority Express with tracking and insurance",
    icon: Truck,
  },
  {
    name: "Overnight Shipping",
    time: "Next Business Day",
    price: "$19.99",
    description: "FedEx/UPS Next Day Air with signature confirmation",
    icon: Clock,
  },
];

const internationalRates = [
  { region: "Canada & Mexico", time: "7-14 Business Days", price: "$14.99" },
  { region: "Europe", time: "10-21 Business Days", price: "$24.99" },
  { region: "Asia & Pacific", time: "14-28 Business Days", price: "$29.99" },
  { region: "Rest of World", time: "14-28 Business Days", price: "$34.99" },
];

const policies = [
  {
    icon: Shield,
    title: "Secure Packaging",
    description: "Every card is shipped in penny sleeves, top loaders, and bubble mailers to ensure it arrives in perfect condition.",
  },
  {
    icon: CheckCircle,
    title: "Tracking Included",
    description: "All orders include tracking numbers sent to your email so you can monitor your package every step of the way.",
  },
  {
    icon: Globe,
    title: "Worldwide Delivery",
    description: "We ship to over 50 countries worldwide with reliable postal and courier services.",
  },
  {
    icon: Package,
    title: "Insurance Available",
    description: "Add shipping insurance for high-value orders to protect against loss or damage during transit.",
  },
];

export default function ShippingPage() {
  return (
    <MainLayout>
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#1a1a2e] to-[#16213e] py-16">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#dc2626]" />
          <div className="absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-[#dc2626]" />
        </div>
        <div className="container mx-auto px-4 relative">
          <div className="flex items-center gap-3 mb-4">
            <Truck className="h-8 w-8 text-[#dc2626]" />
            <span className="text-sm font-bold uppercase tracking-widest text-[#dc2626]">
              Shipping Policy
            </span>
          </div>
          <h1 className="text-4xl font-black text-white md:text-5xl">
            Fast & Reliable <span className="text-[#dc2626]">Delivery</span>
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-300">
            We take pride in getting your Pokemon cards to you safely and quickly.
            Every order is carefully packaged to ensure it arrives in pristine condition.
          </p>
        </div>
      </section>

      {/* Domestic Shipping Options */}
      <section className="container mx-auto px-4 py-16">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-black text-gray-900">Domestic Shipping</h2>
          <p className="mt-2 text-gray-500">United States shipping options</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {shippingOptions.map((option) => (
            <div
              key={option.name}
              className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 transition-all hover:border-[#dc2626] hover:shadow-xl"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-[#dc2626] to-[#b91c1c] text-white transition-transform group-hover:scale-110">
                <option.icon className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">{option.name}</h3>
              <p className="mt-1 text-2xl font-black text-[#dc2626]">{option.time}</p>
              <p className="mt-2 text-sm font-semibold text-gray-700">{option.price}</p>
              <p className="mt-3 text-sm text-gray-500">{option.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Free Shipping Banner */}
      <section className="bg-gradient-to-r from-green-600 to-green-700 py-12">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-black text-white">
            FREE Shipping on Orders Over $50!
          </h2>
          <p className="mt-3 text-lg text-green-100">
            No minimum purchase required for free standard shipping within the United States.
          </p>
        </div>
      </section>

      {/* International Shipping */}
      <section className="container mx-auto px-4 py-16">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-black text-gray-900">International Shipping</h2>
          <p className="mt-2 text-gray-500">We deliver to collectors worldwide</p>
        </div>
        <div className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-gray-200">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-[#1a1a2e] to-[#16213e]">
                <th className="px-6 py-4 text-left text-sm font-bold uppercase tracking-wider text-white">
                  Region
                </th>
                <th className="px-6 py-4 text-left text-sm font-bold uppercase tracking-wider text-white">
                  Delivery Time
                </th>
                <th className="px-6 py-4 text-right text-sm font-bold uppercase tracking-wider text-white">
                  Shipping Cost
                </th>
              </tr>
            </thead>
            <tbody>
              {internationalRates.map((rate, i) => (
                <tr
                  key={rate.region}
                  className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}
                >
                  <td className="px-6 py-4 font-semibold text-gray-900">{rate.region}</td>
                  <td className="px-6 py-4 text-gray-600">{rate.time}</td>
                  <td className="px-6 py-4 text-right font-bold text-[#dc2626]">{rate.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Features */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-black text-gray-900">Shipping Guarantees</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {policies.map((policy) => (
              <div key={policy.title} className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[#dc2626] shadow-md">
                  <policy.icon className="h-8 w-8" />
                </div>
                <h3 className="mb-2 text-lg font-bold text-gray-900">{policy.title}</h3>
                <p className="text-sm text-gray-500">{policy.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container mx-auto px-4 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-8 text-3xl font-black text-gray-900">Shipping FAQs</h2>
          <div className="space-y-4">
            {[
              {
                q: "How are cards packaged?",
                a: "Every card is placed in a penny sleeve, then a rigid top loader, then sealed in a team bag. Multiple cards are shipped in a padded bubble mailer with cardboard stiffeners.",
              },
              {
                q: "Do you ship internationally?",
                a: "Yes! We ship to over 50 countries worldwide. International shipping rates and delivery times vary by destination.",
              },
              {
                q: "Can I track my order?",
                a: "Absolutely. All domestic orders include tracking. You'll receive a tracking number via email as soon as your order ships.",
              },
              {
                q: "What if my order is damaged during shipping?",
                a: "We package cards with extreme care, but if your order arrives damaged, contact us within 48 hours with photos and we'll make it right.",
              },
              {
                q: "When do orders ship?",
                a: "Orders placed before 2:00 PM EST on business days ship the same day. Orders placed after 2:00 PM or on weekends ship the next business day.",
              },
            ].map((faq) => (
              <div
                key={faq.q}
                className="rounded-xl border border-gray-200 bg-white p-6"
              >
                <h3 className="font-bold text-gray-900">{faq.q}</h3>
                <p className="mt-2 text-sm text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  );
}