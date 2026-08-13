"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, ShoppingCart, Star, Minus, Plus, Truck, Shield, RotateCcw, ChevronRight, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useCartStore } from "@/features/cart/store";
import { MainLayout } from "@/components/layout/main-layout";
import { formatPrice } from "@/lib/utils";

const product = {
  id: "1",
  name: "Charizard ex",
  cardNumber: "234/091",
  setCode: "sv3pt5",
  set: "Scarlet & Violet - Paldea Fates",
  condition: "Near Mint",
  rarity: "Ultra Rare",
  language: "English",
  price: 299.99,
  compareAtPrice: 349.99,
  stock: 5,
  rating: 5,
  reviewCount: 24,
  description:
    "Charizard ex is a Fire-type Pokémon card from the Paldea Fates expansion. This ultra rare card features Charizard in its ex form with powerful attacks and high HP.",
  specifications: [
    { label: "Card Number", value: "234/091" },
    { label: "Set", value: "Paldea Fates" },
    { label: "Series", value: "Scarlet & Violet" },
    { label: "Rarity", value: "Ultra Rare" },
    { label: "Type", value: "Fire" },
    { label: "HP", value: "330" },
    { label: "Condition", value: "Near Mint" },
    { label: "Language", value: "English" },
  ],
};

const reviews = [
  {
    id: "1",
    author: "John D.",
    rating: 5,
    date: "2 days ago",
    title: "Perfect condition!",
    comment:
      "Card arrived in perfect condition, exactly as described. Fast shipping too!",
  },
  {
    id: "2",
    author: "Sarah M.",
    rating: 5,
    date: "1 week ago",
    title: "Great seller",
    comment:
      "Excellent card, great price. Would definitely buy from this seller again.",
  },
];

export function ProductPage() {
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = () => {
    addItem(product as any, quantity);
  };

  const imageUrl = `https://images.pokemontcg.io/${product.setCode}/${product.cardNumber.split("/")[0]}.png`;

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-6">
        {/* Breadcrumb */}
        <nav className="mb-6 flex items-center gap-1 text-sm text-gray-500">
          <Link href="/" className="hover:text-gray-900">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link href="/category/singles" className="hover:text-gray-900">Singles</Link>
          <ChevronRight className="h-3 w-3" />
          <Link href="/category/scarlet-violet" className="hover:text-gray-900">Scarlet & Violet</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-gray-900">{product.name}</span>
        </nav>

        <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
          {/* Image Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative overflow-hidden rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-gray-100 p-8">
              <img
                src={imageUrl}
                alt={`${product.name} Pokemon Card ${product.cardNumber}`}
                className="mx-auto h-auto max-h-[500px] w-full object-contain drop-shadow-2xl"
                loading="lazy"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 420'%3E%3Crect width='300' height='420' rx='20' fill='%231a1a2e'/%3E%3Crect x='10' y='10' width='280' height='400' rx='15' fill='%23dc2626'/%3E%3Ccircle cx='150' cy='210' r='60' fill='white'/%3E%3Cpath d='M90 210 A60 60 0 0 1 210 210' fill='%23dc2626'/%3E%3Ccircle cx='150' cy='210' r='20' fill='white' stroke='%231a1a2e' stroke-width='4'/%3E%3C/svg%3E";
                }}
              />
              
              {/* Share Button */}
              <button className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 shadow-sm transition-all hover:border-gray-300 hover:text-gray-900">
                <Share2 className="h-4 w-4" />
              </button>
            </div>

            {/* Thumbnail Images */}
            <div className="flex gap-3">
              <button
                className="h-24 w-24 overflow-hidden rounded-xl border-2 border-[#dc2626] bg-gradient-to-br from-gray-50 to-gray-100 p-2"
                onClick={() => setSelectedImage(0)}
              >
                <img
                  src={imageUrl}
                  alt="Main view"
                  className="h-full w-full object-contain"
                  loading="lazy"
                />
              </button>
              <button
                className="h-24 w-24 overflow-hidden rounded-xl border border-gray-200 bg-gradient-to-br from-gray-50 to-gray-100 p-2 transition-all hover:border-gray-300"
                onClick={() => setSelectedImage(1)}
              >
                <div className="flex h-full w-full items-center justify-center text-gray-400">
                  <span className="text-xs">Back</span>
                </div>
              </button>
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Title & Badges */}
            <div>
              <h1 className="text-3xl font-black text-gray-900">{product.name}</h1>
              <p className="mt-1 text-sm text-gray-500">
                {product.cardNumber} • {product.set}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <Badge className="bg-green-100 text-green-700 hover:bg-green-100">{product.condition}</Badge>
                <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100">{product.rarity}</Badge>
                <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">{product.language}</Badge>
              </div>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-3">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < product.rating
                        ? "fill-yellow-400 text-yellow-400"
                        : "fill-gray-200 text-gray-200"
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm font-medium text-gray-900">{product.rating}.0</span>
              <span className="text-sm text-gray-500">({product.reviewCount} reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-black text-[#dc2626]">
                {formatPrice(product.price)}
              </span>
              {product.compareAtPrice && (
                <>
                  <span className="text-lg text-gray-400 line-through">
                    {formatPrice(product.compareAtPrice)}
                  </span>
                  <Badge className="bg-[#dc2626] text-white">
                    Save {formatPrice(product.compareAtPrice - product.price)}
                  </Badge>
                </>
              )}
            </div>

            {/* Stock */}
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-green-500" />
              <span className="text-sm font-medium text-green-600">
                In Stock ({product.stock} available)
              </span>
            </div>

            <Separator />

            {/* Quantity & Add to Cart */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-gray-700">Quantity:</span>
                <div className="flex items-center rounded-lg border border-gray-200">
                  <button
                    className="flex h-10 w-10 items-center justify-center text-gray-600 transition-colors hover:bg-gray-50"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-12 text-center font-semibold text-gray-900">{quantity}</span>
                  <button
                    className="flex h-10 w-10 items-center justify-center text-gray-600 transition-colors hover:bg-gray-50"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex gap-3">
                <Button 
                  size="lg" 
                  className="flex-1 bg-[#dc2626] text-white hover:bg-[#b91c1c]"
                  onClick={handleAddToCart}
                >
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  Add to Cart
                </Button>
                <Button size="lg" variant="outline" className="border-gray-200">
                  <Heart className="h-5 w-5" />
                </Button>
              </div>

              <Button size="lg" variant="outline" className="w-full border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white">
                Buy It Now
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 rounded-xl border border-gray-200 bg-gray-50 p-4">
              <div className="flex flex-col items-center text-center">
                <Shield className="mb-2 h-6 w-6 text-green-600" />
                <span className="text-xs font-semibold text-gray-900">100% Authentic</span>
              </div>
              <div className="flex flex-col items-center text-center">
                <Truck className="mb-2 h-6 w-6 text-blue-600" />
                <span className="text-xs font-semibold text-gray-900">Fast Shipping</span>
              </div>
              <div className="flex flex-col items-center text-center">
                <RotateCcw className="mb-2 h-6 w-6 text-orange-600" />
                <span className="text-xs font-semibold text-gray-900">Easy Returns</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-12">
          <Tabs defaultValue="description">
            <TabsList className="w-full justify-start rounded-none border-b bg-transparent p-0">
              <TabsTrigger 
                value="description" 
                className="rounded-none border-b-2 border-transparent px-6 py-3 text-sm font-semibold text-gray-500 data-[state=active]:border-[#dc2626] data-[state=active]:text-gray-900"
              >
                Description
              </TabsTrigger>
              <TabsTrigger 
                value="specifications" 
                className="rounded-none border-b-2 border-transparent px-6 py-3 text-sm font-semibold text-gray-500 data-[state=active]:border-[#dc2626] data-[state=active]:text-gray-900"
              >
                Specifications
              </TabsTrigger>
              <TabsTrigger 
                value="reviews" 
                className="rounded-none border-b-2 border-transparent px-6 py-3 text-sm font-semibold text-gray-500 data-[state=active]:border-[#dc2626] data-[state=active]:text-gray-900"
              >
                Reviews ({product.reviewCount})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="description" className="mt-6">
              <div className="prose max-w-none">
                <p className="text-gray-600 leading-relaxed">{product.description}</p>
              </div>
            </TabsContent>

            <TabsContent value="specifications" className="mt-6">
              <div className="overflow-hidden rounded-xl border border-gray-200">
                {product.specifications.map((spec, index) => (
                  <div
                    key={spec.label}
                    className={`flex items-center justify-between px-4 py-3 ${
                      index % 2 === 0 ? "bg-gray-50" : "bg-white"
                    }`}
                  >
                    <span className="font-medium text-gray-700">{spec.label}</span>
                    <span className="text-gray-900">{spec.value}</span>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="reviews" className="mt-6">
              <div className="space-y-6">
                {reviews.map((review) => (
                  <div key={review.id} className="rounded-xl border border-gray-200 p-6">
                    <div className="mb-3 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-sm font-semibold text-gray-700">
                          {review.author.charAt(0)}
                        </div>
                        <div>
                          <span className="font-semibold text-gray-900">{review.author}</span>
                          <div className="flex mt-0.5">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-3.5 w-3.5 ${
                                  i < review.rating
                                    ? "fill-yellow-400 text-yellow-400"
                                    : "fill-gray-200 text-gray-200"
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                      <span className="text-sm text-gray-500">
                        {review.date}
                      </span>
                    </div>
                    <h4 className="font-semibold text-gray-900">{review.title}</h4>
                    <p className="mt-2 text-sm text-gray-600">
                      {review.comment}
                    </p>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </MainLayout>
  );
}