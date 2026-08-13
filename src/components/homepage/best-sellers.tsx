"use client";

import Link from "next/link";
import { ArrowRight, Trophy, Flame, Star, Heart, ShoppingCart } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";

const bestSellers = [
  {
    rank: 1,
    name: "Charizard ex",
    cardNumber: "234/091",
    condition: "Near Mint",
    price: 299.99,
    rating: 4.9,
    reviews: 128,
    setCode: "sv3pt5",
    apiNumber: "234",
    isHighlighted: true,
  },
  {
    rank: 2,
    name: "Pikachu ex",
    cardNumber: "238/091",
    condition: "Near Mint",
    price: 199.99,
    rating: 4.8,
    reviews: 96,
    setCode: "sv3pt5",
    apiNumber: "238",
    isHighlighted: false,
  },
  {
    rank: 3,
    name: "Gengar ex",
    cardNumber: "104/091",
    condition: "Near Mint",
    price: 89.99,
    rating: 4.8,
    reviews: 85,
    setCode: "sv3pt5",
    apiNumber: "104",
    isHighlighted: false,
  },
  {
    rank: 4,
    name: "Mewtwo VSTAR",
    cardNumber: "031/078",
    condition: "Near Mint",
    price: 44.99,
    rating: 4.9,
    reviews: 76,
    setCode: "pgo",
    apiNumber: "031",
    isHighlighted: false,
  },
];

const topDeals = [
  {
    name: "Paldea Evolved Booster Box",
    originalPrice: 164.99,
    salePrice: 139.99,
    discount: 15,
    rating: 4.7,
    reviews: 42,
    imageUrl: "https://images.pokemontcg.io/sv3/1.png",
  },
  {
    name: "Crown Zenith Elite Trainer Box",
    originalPrice: 102.99,
    salePrice: 89.99,
    discount: 13,
    rating: 4.8,
    reviews: 38,
    imageUrl: "https://images.pokemontcg.io/swsh12/1.png",
  },
  {
    name: "Lost Origin Booster Box",
    originalPrice: 174.99,
    salePrice: 139.99,
    discount: 20,
    rating: 4.6,
    reviews: 29,
    imageUrl: "https://images.pokemontcg.io/swsh11/1.png",
  },
  {
    name: "Obsidian Flames Booster Box",
    originalPrice: 144.99,
    salePrice: 129.99,
    discount: 10,
    rating: 4.7,
    reviews: 31,
    imageUrl: "https://images.pokemontcg.io/sv2/1.png",
  },
];

const newReleases = [
  {
    name: "Obsidian Flames Booster Box",
    price: 139.99,
    inStock: true,
    imageUrl: "https://images.pokemontcg.io/sv2/1.png",
  },
  {
    name: "151 Booster Bundle",
    price: 59.99,
    inStock: true,
    imageUrl: "https://images.pokemontcg.io/sv3pt5/1.png",
  },
  {
    name: "Scarlet & Violet Booster Box",
    price: 139.99,
    inStock: true,
    imageUrl: "https://images.pokemontcg.io/sv1/1.png",
  },
  {
    name: "Paradox Rift Booster Box",
    price: 139.99,
    inStock: true,
    imageUrl: "https://images.pokemontcg.io/sv4/1.png",
  },
];

function ProductImage({ setCode, apiNumber, size = "md" }: { setCode: string; apiNumber: string; size?: "sm" | "md" }) {
  const sizeClasses = size === "sm" ? "h-20 w-16" : "h-28 w-24";
  
  return (
    <div className={`${sizeClasses} relative shrink-0 overflow-hidden rounded-lg bg-gradient-to-br from-gray-100 to-gray-200`}>
      <img
        src={`https://images.pokemontcg.io/${setCode}/${apiNumber}.png`}
        alt="Pokemon card"
        className="h-full w-full object-contain p-1"
        loading="lazy"
        onError={(e) => {
          const target = e.target as HTMLImageElement;
          target.style.display = "none";
        }}
      />
    </div>
  );
}

function ProductThumb({ imageUrl }: { imageUrl: string }) {
  return (
    <div className="h-20 w-16 shrink-0 overflow-hidden rounded-lg bg-gradient-to-br from-gray-100 to-gray-200">
      <img
        src={imageUrl}
        alt="Product"
        className="h-full w-full object-contain p-1"
        loading="lazy"
        onError={(e) => {
          const target = e.target as HTMLImageElement;
          target.style.display = "none";
        }}
      />
    </div>
  );
}

function StarRating({ rating, reviews }: { rating: number; reviews: number }) {
  return (
    <div className="flex items-center gap-1">
      <div className="flex">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`h-3 w-3 ${
              i < Math.floor(rating)
                ? "fill-yellow-400 text-yellow-400"
                : "fill-gray-200 text-gray-200"
            }`}
          />
        ))}
      </div>
      <span className="text-[10px] text-gray-500">
        {rating} ({reviews})
      </span>
    </div>
  );
}

export function BestSellers() {
  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4 space-y-12">
        {/* Best Sellers */}
        <div>
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-yellow-100">
                <Trophy className="h-5 w-5 text-yellow-600" />
              </div>
              <div>
                <h2 className="text-xl font-black uppercase tracking-tight text-gray-900">
                  Best Sellers
                </h2>
                <p className="text-xs text-gray-500">The most popular picks from our collectors</p>
              </div>
            </div>
            <Link
              href="/best-sellers"
              className="flex items-center gap-1 text-sm font-semibold text-gray-900 hover:text-[#dc2626]"
            >
              View All
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {bestSellers.map((item) => (
              <Link
                key={item.rank}
                href={`/product/${item.name.toLowerCase().replace(/\s+/g, "-")}`}
                className={`group flex gap-4 rounded-xl border p-4 transition-all hover:shadow-lg ${
                  item.isHighlighted
                    ? "border-yellow-400 bg-yellow-50/50"
                    : "border-gray-200 bg-white hover:border-gray-300"
                }`}
              >
                {/* Rank Badge */}
                <div className="absolute -left-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-gray-900 text-xs font-bold text-white shadow-md">
                  {item.rank}
                </div>

                {/* Product Image */}
                <div className="relative">
                  <ProductImage setCode={item.setCode} apiNumber={item.apiNumber} />
                </div>

                {/* Product Info */}
                <div className="flex flex-1 flex-col">
                  <h3 className="mb-0.5 text-sm font-bold text-gray-900">
                    {item.name}
                  </h3>
                  <p className="mb-2 text-xs text-gray-500">{item.cardNumber}</p>
                  
                  <Badge
                    variant="secondary"
                    className="mb-2 w-fit bg-green-100 text-[10px] font-semibold text-green-700"
                  >
                    {item.condition}
                  </Badge>

                  <StarRating rating={item.rating} reviews={item.reviews} />

                  <div className="mt-auto pt-3">
                    <p className="mb-2 text-lg font-black text-gray-900">
                      {formatPrice(item.price)}
                    </p>
                    <Button
                      size="sm"
                      className="w-full bg-gray-900 text-white hover:bg-gray-800"
                    >
                      View Product
                      <ArrowRight className="ml-1 h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Top Deals */}
        <div>
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-100">
                <Flame className="h-5 w-5 text-red-600" />
              </div>
              <div>
                <h2 className="text-xl font-black uppercase tracking-tight text-gray-900">
                  Top Deals
                </h2>
                <p className="text-xs text-gray-500">Big savings on premium products</p>
              </div>
            </div>
            <Link
              href="/deals"
              className="flex items-center gap-1 text-sm font-semibold text-gray-900 hover:text-[#dc2626]"
            >
              View All
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {topDeals.map((item, index) => (
              <div
                key={index}
                className="group rounded-xl border border-gray-200 bg-white p-4 transition-all hover:border-gray-300 hover:shadow-lg"
              >
                {/* Product Image */}
                <div className="mb-4 flex justify-center">
                  <ProductThumb imageUrl={item.imageUrl} />
                </div>

                {/* Product Info */}
                <h3 className="mb-2 text-sm font-bold text-gray-900 line-clamp-2">
                  {item.name}
                </h3>

                {/* Discount Badge */}
                <Badge className="mb-2 bg-[#dc2626] text-[10px] font-bold text-white">
                  {item.discount}% OFF
                </Badge>

                {/* Price */}
                <div className="mb-2 flex items-baseline gap-2">
                  <span className="text-lg font-black text-[#dc2626]">
                    {formatPrice(item.salePrice)}
                  </span>
                  <span className="text-xs text-gray-400 line-through">
                    {formatPrice(item.originalPrice)}
                  </span>
                </div>

                <StarRating rating={item.rating} reviews={item.reviews} />

                <Button
                  variant="outline"
                  size="sm"
                  className="mt-3 w-full border-[#dc2626] text-[#dc2626] hover:bg-[#dc2626] hover:text-white"
                >
                  View Deal
                  <ArrowRight className="ml-1 h-3 w-3" />
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* New Releases */}
        <div>
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-100">
                <Star className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <h2 className="text-xl font-black uppercase tracking-tight text-gray-900">
                  New Releases
                </h2>
                <p className="text-xs text-gray-500">The latest drops and fresh releases</p>
              </div>
            </div>
            <Link
              href="/new-arrivals"
              className="flex items-center gap-1 text-sm font-semibold text-gray-900 hover:text-[#dc2626]"
            >
              View All
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {newReleases.map((item, index) => (
              <div
                key={index}
                className="group relative rounded-xl border border-gray-200 bg-white p-4 transition-all hover:border-gray-300 hover:shadow-lg"
              >
                {/* NEW Badge */}
                <Badge className="absolute left-3 top-3 bg-purple-600 text-[10px] font-bold text-white">
                  NEW
                </Badge>

                {/* Wishlist Button */}
                <button className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-400 transition-colors hover:border-[#dc2626] hover:text-[#dc2626]">
                  <Heart className="h-4 w-4" />
                </button>

                {/* Product Image */}
                <div className="mb-4 flex justify-center pt-6">
                  <ProductThumb imageUrl={item.imageUrl} />
                </div>

                {/* Product Info */}
                <h3 className="mb-2 text-sm font-bold text-gray-900 line-clamp-2">
                  {item.name}
                </h3>

                {/* In Stock Badge */}
                {item.inStock && (
                  <Badge
                    variant="secondary"
                    className="mb-2 bg-green-100 text-[10px] font-semibold text-green-700"
                  >
                    In Stock
                  </Badge>
                )}

                {/* Price */}
                <p className="mb-3 text-lg font-black text-gray-900">
                  {formatPrice(item.price)}
                </p>

                <Button
                  size="sm"
                  className="w-full bg-purple-600 text-white hover:bg-purple-700"
                >
                  View Product
                  <ArrowRight className="ml-1 h-3 w-3" />
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* Trust Badges */}
        <div className="grid grid-cols-2 gap-4 rounded-xl border border-gray-200 bg-gray-50 p-6 md:grid-cols-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100">
              <span className="text-lg">✓</span>
            </div>
            <div>
              <p className="text-xs font-bold text-gray-900">100% Authentic</p>
              <p className="text-[10px] text-gray-500">All cards are verified</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
              <span className="text-lg">🚚</span>
            </div>
            <div>
              <p className="text-xs font-bold text-gray-900">Fast Shipping</p>
              <p className="text-[10px] text-gray-500">Orders ship daily</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100">
              <span className="text-lg">↩️</span>
            </div>
            <div>
              <p className="text-xs font-bold text-gray-900">Easy Returns</p>
              <p className="text-[10px] text-gray-500">30-day return policy</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-100">
              <span className="text-lg">🔒</span>
            </div>
            <div>
              <p className="text-xs font-bold text-gray-900">Secure Payments</p>
              <p className="text-[10px] text-gray-500">Your data is protected</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}