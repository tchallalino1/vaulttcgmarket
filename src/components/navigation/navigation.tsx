"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Categories", href: "/categories" },
  { label: "Pokemon", href: "/category/pokemon" },
  { label: "Singles", href: "/category/singles" },
  { label: "Sealed Products", href: "/category/sealed-products" },
  { label: "Graded Cards", href: "/category/graded-cards" },
  { label: "Accessories", href: "/category/accessories" },
  { label: "Deals", href: "/deals" },
  { label: "New Arrivals", href: "/new-arrivals" },
  { label: "Preorders", href: "/preorders" },
  { label: "Sell To Us", href: "/sell-to-us" },
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="hidden bg-[#1a1a2e] lg:block border-b border-gray-700">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-0 overflow-x-auto">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href || pathname.startsWith(link.href + "/");
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative whitespace-nowrap px-4 py-4 text-[13px] font-bold uppercase tracking-wide transition-colors",
                  isActive
                    ? "text-white"
                    : "text-gray-400 hover:text-white"
                )}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#dc2626]" />
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
