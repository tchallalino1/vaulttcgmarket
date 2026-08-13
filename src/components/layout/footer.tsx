import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { SITE_NAME } from "@/constants";

const footerLinks = {
  shop: [
    { label: "All Products", href: "/products" },
    { label: "Singles", href: "/category/singles" },
    { label: "Sealed Products", href: "/category/sealed-products" },
    { label: "Graded Cards", href: "/category/graded-cards" },
    { label: "Accessories", href: "/category/accessories" },
    { label: "Deals", href: "/deals" },
  ],
  help: [
    { label: "Contact Us", href: "/contact" },
    { label: "Shipping Policy", href: "/shipping" },
    { label: "Returns & Refunds", href: "/returns" },
    { label: "FAQ", href: "/faq" },
    { label: "Track Order", href: "/track-order" },
  ],
  account: [
    { label: "My Account", href: "/dashboard" },
    { label: "Orders", href: "/dashboard/orders" },
    { label: "Wishlist", href: "/wishlist" },
    { label: "Login / Register", href: "/login" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Sell To Us", href: "/sell-to-us" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
};

const paymentMethods = [
  { name: "Visa", icon: "💳" },
  { name: "Mastercard", icon: "💳" },
  { name: "Amex", icon: "💳" },
  { name: "Discover", icon: "💳" },
  { name: "PayPal", icon: "💰" },
  { name: "Apple Pay", icon: "🍎" },
  { name: "Google Pay", icon: "🔵" },
];

export function Footer() {
  return (
    <footer className="bg-[#1a1a2e] text-white">
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-6">
          {/* Brand */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded bg-white font-bold text-[#1a1a2e] text-lg">
                V
              </div>
              <div className="leading-tight">
                <div className="text-xl font-black tracking-tight">
                  VAULT<span className="text-[#dc2626]">TCG</span>
                </div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-gray-400">
                  Market
                </div>
              </div>
            </Link>
            <p className="mt-4 max-w-[280px] text-xs leading-relaxed text-gray-400">
              Your ultimate destination for Pokemon cards. Authentic products,
              fair prices, and fast shipping worldwide.
            </p>
            <div className="mt-5 space-y-3">
              <a href="mailto:vaultpokemonn@gmail.com" className="flex items-center gap-2.5 text-sm text-gray-300 transition-colors hover:text-white">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10">
                  <Mail className="h-4 w-4 text-[#dc2626]" />
                </div>
                vaultpokemonn@gmail.com
              </a>
              <a href="tel:+13852013024" className="flex items-center gap-2.5 text-sm text-gray-300 transition-colors hover:text-white">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10">
                  <Phone className="h-4 w-4 text-[#dc2626]" />
                </div>
                +1 (385) 201-3024
              </a>
            </div>
            {/* Social Icons */}
            <div className="mt-4 flex gap-2">
              {["f", "📸", "🐦", "▶"].map((icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-xs text-gray-400 transition-colors hover:bg-[#dc2626] hover:text-white"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-white">
              Shop
            </h3>
            <ul className="space-y-2">
              {footerLinks.shop.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs text-gray-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-white">
              Help
            </h3>
            <ul className="space-y-2">
              {footerLinks.help.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs text-gray-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account */}
          <div>
            <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-white">
              Account
            </h3>
            <ul className="space-y-2">
              {footerLinks.account.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs text-gray-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-white">
              Company
            </h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs text-gray-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Bar */}
        <div className="mt-8 border-t border-white/10 pt-8">
          <div className="grid items-center gap-6 md:grid-cols-2">
            <div>
              <h3 className="mb-1 text-sm font-bold uppercase tracking-wide">
                Newsletter
              </h3>
              <p className="text-xs text-gray-400">
                Be the first to know about new products and exclusive deals.
              </p>
            </div>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 rounded-md border border-white/20 bg-white/10 px-4 py-2 text-sm text-white placeholder:text-gray-500 focus:border-[#dc2626] focus:outline-none"
              />
              <button className="rounded-md bg-[#dc2626] px-6 py-2 text-sm font-bold uppercase text-white hover:bg-[#b91c1c]">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 border-t border-white/10 pt-6">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-[11px] text-gray-500">
              © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
            </p>
            <div className="flex items-center gap-2">
              {paymentMethods.map((method) => (
                <span
                  key={method.name}
                  className="flex h-7 items-center rounded border border-white/20 bg-white/5 px-2 text-[10px] font-medium text-gray-400"
                >
                  {method.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
