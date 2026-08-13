"use client";

import Link from "next/link";
import { MainLayout } from "@/components/layout/main-layout";
import { ChevronRight, ArrowRight } from "lucide-react";

const categories = [
  {
    name: "Single Cards",
    slug: "singles",
    description: "Individual Pokemon cards from every era and set",
    count: 9842,
    gradient: "from-blue-500 to-indigo-600",
    images: [
      "https://images.pokemontcg.io/sv3pt5/234.png",
      "https://images.pokemontcg.io/sv3pt5/238.png",
      "https://images.pokemontcg.io/sv3pt5/104.png",
    ],
    popular: ["Charizard ex", "Pikachu ex", "Umbreon VMAX", "Lugia V"],
  },
  {
    name: "Booster Boxes",
    slug: "booster-boxes",
    description: "Factory sealed 36-pack booster boxes",
    count: 342,
    gradient: "from-orange-500 to-red-600",
    images: [
      "https://images.pokemontcg.io/sv3pt5/234.png",
      "https://images.pokemontcg.io/sv2/156.png",
      "https://images.pokemontcg.io/swsh12/202.png",
    ],
    popular: ["Paldea Fates", "Obsidian Flames", "Crown Zenith", "Lost Origin"],
  },
  {
    name: "Booster Packs",
    slug: "booster-packs",
    description: "Individual sealed booster packs",
    count: 1256,
    gradient: "from-green-500 to-emerald-600",
    images: [
      "https://images.pokemontcg.io/sv3/196.png",
      "https://images.pokemontcg.io/sv1/094.png",
      "https://images.pokemontcg.io/swsh11/196.png",
    ],
    popular: ["Paldea Fates", "Paldea Evolved", "SV Base", "Crown Zenith"],
  },
  {
    name: "Elite Trainer Boxes",
    slug: "elite-trainer-boxes",
    description: "ETBs with packs, sleeves, dice, and more",
    count: 567,
    gradient: "from-purple-500 to-violet-600",
    images: [
      "https://images.pokemontcg.io/pgo/094.png",
      "https://images.pokemontcg.io/swsh12/168.png",
      "https://images.pokemontcg.io/sv3pt5/161.png",
    ],
    popular: ["Paldea Fates ETB", "Crown Zenith ETB", "Pokemon GO ETB"],
  },
  {
    name: "Graded Cards",
    slug: "graded-cards",
    description: "PSA, BGS, and CGC graded Pokemon cards",
    count: 1234,
    gradient: "from-yellow-500 to-amber-600",
    images: [
      "https://images.pokemontcg.io/sv3pt5/234.png",
      "https://images.pokemontcg.io/swsh9/215.png",
      "https://images.pokemontcg.io/pgo/031.png",
    ],
    popular: ["PSA 10", "BGS 9.5", "CGC 10", "PSA 9"],
  },
  {
    name: "Accessories",
    slug: "accessories",
    description: "Sleeves, binders, deck boxes, and more",
    count: 876,
    gradient: "from-pink-500 to-rose-600",
    images: [
      "https://images.pokemontcg.io/sv3pt5/238.png",
      "https://images.pokemontcg.io/swsh12/156.png",
      "https://images.pokemontcg.io/sv3/054.png",
    ],
    popular: ["Card Sleeves", "Binders", "Top Loaders", "Deck Boxes"],
  },
];

function CategoryImage({ images, gradient }: { images: string[]; gradient: string }) {
  return (
    <div className="relative h-44 w-full overflow-hidden rounded-xl bg-white">
      {/* Stacked cards effect */}
      <div className="absolute inset-0 flex items-center justify-center">
        {/* Back card */}
        <div className="absolute left-6 top-2 h-40 w-28 rotate-[-12deg] overflow-hidden rounded-lg shadow-lg opacity-60">
          <img
            src={images[2] || images[0]}
            alt=""
            className="h-full w-full object-contain"
            loading="lazy"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = "none";
            }}
          />
        </div>
        {/* Middle card */}
        <div className="absolute left-16 top-1 h-40 w-28 rotate-[6deg] overflow-hidden rounded-lg shadow-xl opacity-80">
          <img
            src={images[1] || images[0]}
            alt=""
            className="h-full w-full object-contain"
            loading="lazy"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = "none";
            }}
          />
        </div>
        {/* Front card */}
        <div className="absolute right-6 top-0 h-42 w-30 rotate-[-3deg] overflow-hidden rounded-lg shadow-2xl z-10">
          <img
            src={images[0]}
            alt=""
            className="h-full w-full object-contain"
            loading="lazy"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = "none";
            }}
          />
        </div>
      </div>
      {/* Gradient overlay at bottom */}
      <div className={`absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t ${gradient} opacity-20`} />
    </div>
  );
}

export default function CategoriesPage() {
  return (
    <MainLayout>
      {/* Hero */}
      <section className="bg-gradient-to-r from-gray-50 to-white border-b border-gray-100">
        <div className="container mx-auto px-4 py-10">
          <nav className="mb-4 flex items-center gap-1.5 text-sm text-gray-500">
            <Link href="/" className="hover:text-gray-900 transition-colors">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-gray-900 font-medium">Categories</span>
          </nav>
          <h1 className="text-4xl font-black uppercase tracking-tight text-gray-900 md:text-5xl">
            Shop by <span className="text-[#dc2626]">Category</span>
          </h1>
          <p className="mt-3 max-w-lg text-gray-600">
            Find exactly what you&apos;re looking for. From single cards to sealed products, we have it all.
          </p>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/category/${category.slug}`}
              className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:border-gray-300 hover:shadow-xl"
            >
              {/* Top Gradient Bar */}
              <div className={`h-2 bg-gradient-to-r ${category.gradient}`} />

              {/* Product Images */}
              <div className="px-4 pt-4">
                <CategoryImage images={category.images} gradient={category.gradient} />
              </div>

              <div className="p-4">
                {/* Title & Count */}
                <div className="flex items-start justify-between">
                  <h2 className="text-xl font-black text-gray-900 group-hover:text-[#dc2626] transition-colors">
                    {category.name}
                  </h2>
                  <span className="text-sm font-bold text-gray-400">
                    {category.count.toLocaleString()}
                  </span>
                </div>
                <p className="mt-1 text-sm text-gray-500">
                  {category.description}
                </p>

                {/* Popular Items */}
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                    Popular
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {category.popular.map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-gray-100 px-2.5 py-1 text-[10px] font-semibold text-gray-600"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="mt-3 flex items-center gap-2 text-sm font-bold text-[#dc2626] group-hover:gap-3 transition-all">
                  Browse {category.name}
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-gray-50 py-12">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-black text-gray-900">Can&apos;t Find What You&apos;re Looking For?</h2>
          <p className="mt-2 text-gray-500">
            Browse all our products or use the search bar to find specific cards.
          </p>
          <div className="mt-6 flex items-center justify-center gap-4">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-lg bg-[#dc2626] px-6 py-3 text-sm font-bold text-white hover:bg-[#b91c1c]"
            >
              View All Products
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/sell-to-us"
              className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-bold text-gray-900 hover:bg-gray-50"
            >
              Sell To Us
            </Link>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}