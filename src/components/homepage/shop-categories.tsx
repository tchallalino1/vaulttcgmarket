"use client";

import Link from "next/link";
import { ArrowRight, Sparkles, Package, Box, Shield, Briefcase } from "lucide-react";

const categories = [
  {
    name: "Singles",
    slug: "singles",
    description: "Individual Cards",
    imageUrl: "/images/categories/singles.svg",
    fallbackGradient: "from-blue-500 to-blue-600",
    ctaText: "Browse Singles",
    icon: Package,
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    lineColor: "bg-blue-500",
    ctaColor: "text-blue-600 hover:text-blue-700",
  },
  {
    name: "Booster Boxes",
    slug: "booster-boxes",
    description: "Sealed Products",
    imageUrl: "/images/categories/booster-boxes.svg",
    fallbackGradient: "from-green-500 to-green-600",
    ctaText: "Shop Booster Boxes",
    icon: Box,
    iconBg: "bg-green-100",
    iconColor: "text-green-600",
    lineColor: "bg-green-500",
    ctaColor: "text-green-600 hover:text-green-700",
  },
  {
    name: "Elite Trainer Boxes",
    slug: "elite-trainer-boxes",
    description: "Complete Sets",
    imageUrl: "/images/categories/elite-trainer-boxes.svg",
    fallbackGradient: "from-purple-500 to-purple-600",
    ctaText: "Explore ETBs",
    icon: Package,
    iconBg: "bg-purple-100",
    iconColor: "text-purple-600",
    lineColor: "bg-purple-500",
    ctaColor: "text-purple-600 hover:text-purple-700",
  },
  {
    name: "Graded Cards",
    slug: "graded-cards",
    description: "Professional Grades",
    imageUrl: "/images/categories/graded-cards.svg",
    fallbackGradient: "from-red-500 to-red-600",
    ctaText: "View Graded Cards",
    icon: Shield,
    iconBg: "bg-red-100",
    iconColor: "text-red-600",
    lineColor: "bg-red-500",
    ctaColor: "text-red-600 hover:text-red-700",
  },
  {
    name: "Accessories",
    slug: "accessories",
    description: "Sleeves & More",
    imageUrl: "/images/categories/accessories.svg",
    fallbackGradient: "from-orange-500 to-orange-600",
    ctaText: "Shop Accessories",
    icon: Briefcase,
    iconBg: "bg-orange-100",
    iconColor: "text-orange-600",
    lineColor: "bg-orange-500",
    ctaColor: "text-orange-600 hover:text-orange-700",
  },
];

function CategoryImage({ imageUrl, name, fallbackGradient }: { imageUrl: string; name: string; fallbackGradient: string }) {
  return (
    <img
      src={imageUrl}
      alt={`${name} Pokemon products`}
      className="h-40 w-full object-contain drop-shadow-lg transition-transform duration-300 group-hover:scale-105"
      loading="lazy"
      onError={(e) => {
        const target = e.target as HTMLImageElement;
        target.style.display = "none";
        const parent = target.parentElement;
        if (parent && !parent.querySelector(".fallback-icon")) {
          const fallback = document.createElement("div");
          fallback.className = `fallback-icon flex h-40 w-full items-center justify-center bg-gradient-to-br ${fallbackGradient} rounded-lg`;
          fallback.innerHTML = `<span class="text-6xl drop-shadow-lg">🃏</span>`;
          parent.appendChild(fallback);
        }
      }}
    />
  );
}

export function ShopCategories() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-[1fr_4fr] items-start">
          {/* Left Content */}
          <div className="lg:sticky lg:top-24">
            <div className="mb-4 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#dc2626]" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#dc2626]">
                Browse and Discover
              </span>
            </div>

            <h2 className="mb-4 text-4xl font-black uppercase leading-tight text-gray-900 lg:text-5xl">
              Shop <span className="text-[#dc2626]">By</span>
              <br />
              Category
            </h2>

            <p className="mb-8 max-w-sm text-sm leading-relaxed text-gray-500">
              Find exactly what you're looking for from our premium collection.
            </p>

            <Link
              href="/categories"
              className="inline-flex items-center gap-2 rounded-lg border-2 border-[#dc2626] px-6 py-3 text-sm font-bold uppercase tracking-wide text-[#dc2626] transition-all hover:bg-[#dc2626] hover:text-white"
            >
              View All Categories
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Right Content - Category Cards */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/category/${category.slug}`}
                className="group relative flex flex-col rounded-xl border border-gray-200 bg-white p-4 transition-all duration-300 hover:border-gray-300 hover:shadow-lg"
              >
                {/* Product Image */}
                <div className="mb-4 flex h-44 items-center justify-center overflow-hidden rounded-lg bg-gradient-to-br from-gray-50 to-gray-100">
                  <CategoryImage
                    imageUrl={category.imageUrl}
                    name={category.name}
                    fallbackGradient={category.fallbackGradient}
                  />
                </div>

                {/* Icon */}
                <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-full ${category.iconBg}`}>
                  <category.icon className={`h-5 w-5 ${category.iconColor}`} />
                </div>

                {/* Content */}
                <h3 className="mb-1 text-sm font-bold uppercase tracking-wide text-gray-900">
                  {category.name}
                </h3>
                <p className="mb-3 text-xs text-gray-500">
                  {category.description}
                </p>

                {/* Colored Line */}
                <div className={`mb-3 h-0.5 w-8 rounded ${category.lineColor}`} />

                {/* CTA Link */}
                <div className={`mt-auto inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wide ${category.ctaColor} transition-colors`}>
                  {category.ctaText}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
