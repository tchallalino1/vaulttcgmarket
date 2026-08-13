"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  Shield,
  Truck,
  CreditCard,
  Award,
  RotateCcw,
  X,
  SlidersHorizontal,
  Grid3X3,
  List,
  CheckCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ProductCard, ProductBadge } from "@/components/product/product-card";
import { MainLayout } from "@/components/layout/main-layout";
import { SORT_OPTIONS } from "@/constants";

const categoryData: Record<string, {
  title: string;
  description: string;
  cardCount: number;
  images: string[];
  products: Array<{
    id: string;
    name: string;
    cardNumber?: string;
    setCode: string;
    setName: string;
    condition: string;
    price: number;
    badge?: ProductBadge;
    rating: number;
    reviewCount: number;
    productType: "single" | "sealed" | "graded" | "accessory";
  }>;
}> = {
  singles: {
    title: "Singles",
    description: "Authentic Pokemon singles from every era.",
    cardCount: 9842,
    images: [
      "https://images.pokemontcg.io/sv3pt5/234.png",
      "https://images.pokemontcg.io/sv3pt5/238.png",
      "https://images.pokemontcg.io/sv3pt5/104.png",
      "https://images.pokemontcg.io/pgo/031.png",
      "https://images.pokemontcg.io/swsh12/202.png",
    ],
    products: [
      { id: "1", name: "Charizard ex", cardNumber: "234/091", setCode: "sv3pt5", setName: "Paldea Fates", condition: "Near Mint", price: 299.99, badge: "hot", rating: 4.9, reviewCount: 128, productType: "single" },
      { id: "2", name: "Pikachu ex", cardNumber: "238/091", setCode: "sv3pt5", setName: "Paldea Fates", condition: "Near Mint", price: 199.99, badge: "new", rating: 4.8, reviewCount: 96, productType: "single" },
      { id: "3", name: "Gengar ex", cardNumber: "104/091", setCode: "sv3pt5", setName: "Paldea Fates", condition: "Near Mint", price: 89.99, badge: "trending", rating: 4.8, reviewCount: 85, productType: "single" },
      { id: "4", name: "Mewtwo VSTAR", cardNumber: "031/078", setCode: "pgo", setName: "Pokemon GO", condition: "Near Mint", price: 44.99, badge: "low_stock", rating: 4.9, reviewCount: 76, productType: "single" },
      { id: "5", name: "Lugia V", cardNumber: "186/172", setCode: "swsh12", setName: "Crown Zenith", condition: "Near Mint", price: 79.99, badge: null, rating: 4.7, reviewCount: 64, productType: "single" },
      { id: "6", name: "Umbreon VMAX", cardNumber: "215/203", setCode: "sv3pt5", setName: "Paldea Fates", condition: "Near Mint", price: 349.99, badge: "best_seller", rating: 5.0, reviewCount: 203, productType: "single" },
      { id: "7", name: "Charizard VMAX", cardNumber: "075/073", setCode: "sv2", setName: "Obsidian Flames", condition: "Near Mint", price: 199.99, badge: null, rating: 4.6, reviewCount: 42, productType: "single" },
      { id: "8", name: "Eevee VMAX", cardNumber: "209/203", setCode: "sv3pt5", setName: "Paldea Fates", condition: "Lightly Played", price: 149.99, badge: null, rating: 4.5, reviewCount: 38, productType: "single" },
      { id: "9", name: "Mew VMAX", cardNumber: "249/264", setCode: "sv3", setName: "Paldea Evolved", condition: "Near Mint", price: 49.99, badge: "sale", rating: 4.7, reviewCount: 91, productType: "single" },
      { id: "10", name: "Rayquaza VMAX", cardNumber: "218/203", setCode: "sv3pt5", setName: "Paldea Fates", condition: "Near Mint", price: 89.99, badge: null, rating: 4.8, reviewCount: 55, productType: "single" },
      { id: "11", name: "Darkrai V", cardNumber: "173/172", setCode: "swsh11", setName: "Lost Origin", condition: "Near Mint", price: 34.99, badge: null, rating: 4.6, reviewCount: 41, productType: "single" },
      { id: "12", name: "Arceus VSTAR", cardNumber: "176/172", setCode: "swsh11", setName: "Lost Origin", condition: "Near Mint", price: 54.99, badge: null, rating: 4.7, reviewCount: 38, productType: "single" },
    ],
  },
  "booster-boxes": {
    title: "Booster Boxes",
    description: "Factory sealed 36-pack booster boxes.",
    cardCount: 342,
    images: [],
    products: [
      { id: "bb1", name: "Paldea Fates Booster Box", setCode: "sv3pt5", setName: "Paldea Fates", condition: "Sealed", price: 142.99, badge: "best_seller", rating: 4.9, reviewCount: 312, productType: "sealed" },
      { id: "bb2", name: "Obsidian Flames Booster Box", setCode: "sv2", setName: "Obsidian Flames", condition: "Sealed", price: 139.99, badge: "new", rating: 4.7, reviewCount: 189, productType: "sealed" },
      { id: "bb3", name: "Paldea Evolved Booster Box", setCode: "sv3", setName: "Paldea Evolved", condition: "Sealed", price: 141.99, badge: null, rating: 4.8, reviewCount: 201, productType: "sealed" },
      { id: "bb4", name: "Scarlet & Violet Booster Box", setCode: "sv1", setName: "Scarlet & Violet", condition: "Sealed", price: 134.99, badge: null, rating: 4.6, reviewCount: 156, productType: "sealed" },
      { id: "bb5", name: "Lost Origin Booster Box", setCode: "swsh11", setName: "Lost Origin", condition: "Sealed", price: 129.99, badge: null, rating: 4.7, reviewCount: 134, productType: "sealed" },
      { id: "bb6", name: "Astral Radiance Booster Box", setCode: "swsh9", setName: "Astral Radiance", condition: "Sealed", price: 124.99, badge: "sale", rating: 4.6, reviewCount: 112, productType: "sealed" },
    ],
  },
  "booster-packs": {
    title: "Booster Packs",
    description: "Individual sealed booster packs.",
    cardCount: 1256,
    images: [],
    products: [
      { id: "bp1", name: "Paldea Fates Booster Pack", setCode: "sv3pt5", setName: "Paldea Fates", condition: "Sealed", price: 5.99, badge: "hot", rating: 4.8, reviewCount: 567, productType: "sealed" },
      { id: "bp2", name: "Paldea Evolved Booster Pack", setCode: "sv3", setName: "Paldea Evolved", condition: "Sealed", price: 4.99, badge: null, rating: 4.7, reviewCount: 432, productType: "sealed" },
      { id: "bp3", name: "Obsidian Flames Booster Pack", setCode: "sv2", setName: "Obsidian Flames", condition: "Sealed", price: 4.99, badge: null, rating: 4.7, reviewCount: 389, productType: "sealed" },
      { id: "bp4", name: "Crown Zenith Booster Pack", setCode: "swsh12", setName: "Crown Zenith", condition: "Sealed", price: 5.49, badge: "best_seller", rating: 4.9, reviewCount: 789, productType: "sealed" },
      { id: "bp5", name: "Lost Origin Booster Pack", setCode: "swsh11", setName: "Lost Origin", condition: "Sealed", price: 4.49, badge: null, rating: 4.6, reviewCount: 345, productType: "sealed" },
      { id: "bp6", name: "Pokemon GO Booster Pack", setCode: "pgo", setName: "Pokemon GO", condition: "Sealed", price: 4.99, badge: null, rating: 4.5, reviewCount: 234, productType: "sealed" },
    ],
  },
  "elite-trainer-boxes": {
    title: "Elite Trainer Boxes",
    description: "ETBs with packs, sleeves, dice, and more.",
    cardCount: 567,
    images: [],
    products: [
      { id: "etb1", name: "Paldea Fates Elite Trainer Box", setCode: "sv3pt5", setName: "Paldea Fates", condition: "Sealed", price: 89.99, badge: "best_seller", rating: 4.9, reviewCount: 445, productType: "sealed" },
      { id: "etb2", name: "Crown Zenith Elite Trainer Box", setCode: "swsh12", setName: "Crown Zenith", condition: "Sealed", price: 84.99, badge: null, rating: 4.8, reviewCount: 367, productType: "sealed" },
      { id: "etb3", name: "Obsidian Flames Elite Trainer Box", setCode: "sv2", setName: "Obsidian Flames", condition: "Sealed", price: 89.99, badge: "new", rating: 4.7, reviewCount: 234, productType: "sealed" },
      { id: "etb4", name: "Pokemon GO Elite Trainer Box", setCode: "pgo", setName: "Pokemon GO", condition: "Sealed", price: 79.99, badge: null, rating: 4.5, reviewCount: 198, productType: "sealed" },
      { id: "etb5", name: "Paldea Evolved Elite Trainer Box", setCode: "sv3", setName: "Paldea Evolved", condition: "Sealed", price: 89.99, badge: null, rating: 4.8, reviewCount: 289, productType: "sealed" },
      { id: "etb6", name: "Scarlet & Violet Elite Trainer Box", setCode: "sv1", setName: "Scarlet & Violet", condition: "Sealed", price: 84.99, badge: "sale", rating: 4.6, reviewCount: 178, productType: "sealed" },
    ],
  },
  "sealed-products": {
    title: "Sealed Products",
    description: "Factory sealed Pokemon TCG products.",
    cardCount: 3421,
    images: [
      "https://images.pokemontcg.io/sv3pt5/234.png",
      "https://images.pokemontcg.io/swsh12/202.png",
    ],
    products: [
      { id: "s1", name: "Paldea Fates Booster Box", setCode: "sv3pt5", setName: "Paldea Fates", condition: "Sealed", price: 142.99, badge: "best_seller", rating: 4.9, reviewCount: 312, productType: "sealed" },
      { id: "s2", name: "Crown Zenith Elite Trainer Box", setCode: "swsh12", setName: "Crown Zenith", condition: "Sealed", price: 89.99, badge: null, rating: 4.8, reviewCount: 267, productType: "sealed" },
      { id: "s3", name: "Obsidian Flames Booster Box", setCode: "sv2", setName: "Obsidian Flames", condition: "Sealed", price: 139.99, badge: "new", rating: 4.7, reviewCount: 189, productType: "sealed" },
      { id: "s4", name: "Paldea Evolved Booster Box", setCode: "sv3", setName: "Paldea Evolved", condition: "Sealed", price: 141.99, badge: null, rating: 4.8, reviewCount: 201, productType: "sealed" },
      { id: "s5", name: "Scarlet & Violet Booster Box", setCode: "sv1", setName: "Scarlet & Violet", condition: "Sealed", price: 134.99, badge: null, rating: 4.6, reviewCount: 156, productType: "sealed" },
      { id: "s6", name: "Crown Zenith Booster Bundle", setCode: "swsh12", setName: "Crown Zenith", condition: "Sealed", price: 54.99, badge: "hot", rating: 4.9, reviewCount: 445, productType: "sealed" },
      { id: "s7", name: "Pokemon GO Elite Trainer Box", setCode: "pgo", setName: "Pokemon GO", condition: "Sealed", price: 79.99, badge: null, rating: 4.5, reviewCount: 98, productType: "sealed" },
      { id: "s8", name: "Lost Origin Booster Box", setCode: "swsh11", setName: "Lost Origin", condition: "Sealed", price: 129.99, badge: null, rating: 4.7, reviewCount: 134, productType: "sealed" },
    ],
  },
  "graded-cards": {
    title: "Graded Cards",
    description: "Professionally graded Pokemon cards.",
    cardCount: 1234,
    images: [],
    products: [
      { id: "g1", name: "PSA 10 Charizard VMAX", setCode: "sv2", setName: "Obsidian Flames", condition: "Graded", price: 1299.99, badge: "hot", rating: 5.0, reviewCount: 18, productType: "graded" },
      { id: "g2", name: "BGS 9.5 Pikachu ex", setCode: "sv3pt5", setName: "Paldea Fates", condition: "Graded", price: 449.99, badge: null, rating: 4.9, reviewCount: 12, productType: "graded" },
      { id: "g3", name: "PSA 10 Umbreon VMAX", setCode: "sv3pt5", setName: "Paldea Fates", condition: "Graded", price: 2199.99, badge: null, rating: 5.0, reviewCount: 8, productType: "graded" },
      { id: "g4", name: "CGC 9.5 Lugia V", setCode: "swsh12", setName: "Crown Zenith", condition: "Graded", price: 349.99, badge: null, rating: 4.8, reviewCount: 15, productType: "graded" },
    ],
  },
  accessories: {
    title: "Accessories",
    description: "Card sleeves, binders, and more.",
    cardCount: 876,
    images: [],
    products: [
      { id: "a1", name: "Ultra Pro Card Sleeves (100ct)", setCode: "sv3pt5", setName: "Ultra Pro", condition: "New", price: 7.99, badge: null, rating: 4.7, reviewCount: 567, productType: "accessory" },
      { id: "a2", name: "BCW 9-Pocket Binder", setCode: "sv3pt5", setName: "BCW", condition: "New", price: 14.99, badge: "best_seller", rating: 4.8, reviewCount: 432, productType: "accessory" },
      { id: "a3", name: "Dragon Shield Card Sleeves (100ct)", setCode: "sv3pt5", setName: "Dragon Shield", condition: "New", price: 11.99, badge: null, rating: 4.9, reviewCount: 891, productType: "accessory" },
      { id: "a4", name: "Ultimate Guard Binder Pages (10pk)", setCode: "sv3pt5", setName: "Ultimate Guard", condition: "New", price: 19.99, badge: null, rating: 4.6, reviewCount: 234, productType: "accessory" },
    ],
  },
  pokemon: {
    title: "Pokemon",
    description: "All Pokemon TCG products.",
    cardCount: 15234,
    images: [
      "https://images.pokemontcg.io/sv3pt5/234.png",
      "https://images.pokemontcg.io/sv3pt5/238.png",
      "https://images.pokemontcg.io/sv3pt5/104.png",
    ],
    products: [
      { id: "p1", name: "Charizard ex", cardNumber: "234/091", setCode: "sv3pt5", setName: "Paldea Fates", condition: "Near Mint", price: 299.99, badge: "hot", rating: 4.9, reviewCount: 128, productType: "single" },
      { id: "p2", name: "Paldea Fates Booster Box", setCode: "sv3pt5", setName: "Paldea Fates", condition: "Sealed", price: 142.99, badge: "best_seller", rating: 4.9, reviewCount: 312, productType: "sealed" },
      { id: "p3", name: "PSA 10 Charizard VMAX", setCode: "sv2", setName: "Obsidian Flames", condition: "Graded", price: 1299.99, badge: "hot", rating: 5.0, reviewCount: 18, productType: "graded" },
      { id: "p4", name: "Pikachu ex", cardNumber: "238/091", setCode: "sv3pt5", setName: "Paldea Fates", condition: "Near Mint", price: 199.99, badge: "new", rating: 4.8, reviewCount: 96, productType: "single" },
      { id: "p5", name: "Crown Zenith ETB", setCode: "swsh12", setName: "Crown Zenith", condition: "Sealed", price: 89.99, badge: null, rating: 4.8, reviewCount: 267, productType: "sealed" },
      { id: "p6", name: "Gengar ex", cardNumber: "104/091", setCode: "sv3pt5", setName: "Paldea Fates", condition: "Near Mint", price: 89.99, badge: "trending", rating: 4.8, reviewCount: 85, productType: "single" },
    ],
  },
  deals: {
    title: "Deals",
    description: "Special offers and discounts.",
    cardCount: 567,
    images: [],
    products: [
      { id: "d1", name: "Mew VMAX", cardNumber: "249/264", setCode: "sv3", setName: "Paldea Evolved", condition: "Near Mint", price: 49.99, badge: "sale", rating: 4.7, reviewCount: 91, productType: "single" },
      { id: "d2", name: "Eevee VMAX", cardNumber: "209/203", setCode: "sv3pt5", setName: "Paldea Fates", condition: "Lightly Played", price: 149.99, badge: "sale", rating: 4.5, reviewCount: 38, productType: "single" },
      { id: "d3", name: "Pokemon GO ETB", setCode: "pgo", setName: "Pokemon GO", condition: "Sealed", price: 79.99, badge: "sale", rating: 4.5, reviewCount: 98, productType: "sealed" },
    ],
  },
  "new-arrivals": {
    title: "New Arrivals",
    description: "Latest additions to our collection.",
    cardCount: 234,
    images: [],
    products: [
      { id: "n1", name: "Pikachu ex", cardNumber: "238/091", setCode: "sv3pt5", setName: "Paldea Fates", condition: "Near Mint", price: 199.99, badge: "new", rating: 4.8, reviewCount: 96, productType: "single" },
      { id: "n2", name: "Obsidian Flames Booster Box", setCode: "sv2", setName: "Obsidian Flames", condition: "Sealed", price: 139.99, badge: "new", rating: 4.7, reviewCount: 189, productType: "sealed" },
      { id: "n3", name: "Gengar ex", cardNumber: "104/091", setCode: "sv3pt5", setName: "Paldea Fates", condition: "Near Mint", price: 89.99, badge: "new", rating: 4.8, reviewCount: 85, productType: "single" },
    ],
  },
};

const defaultCategory = {
  title: "Products",
  description: "Browse our collection.",
  cardCount: 0,
  images: [],
  products: [],
};

const priceFilters = [
  { label: "Under $25", value: "under-25", count: 1231 },
  { label: "$25 - $50", value: "25-50", count: 2153 },
  { label: "$50 - $100", value: "50-100", count: 1876 },
  { label: "$100 - $250", value: "100-250", count: 1234 },
  { label: "Over $250", value: "over-250", count: 567 },
];

const conditionFilters = [
  { label: "Near Mint", value: "near_mint", count: 4231 },
  { label: "Lightly Played", value: "lightly_played", count: 2103 },
  { label: "Moderately Played", value: "moderately_played", count: 1024 },
  { label: "Heavily Played", value: "heavily_played", count: 505 },
  { label: "Damaged", value: "damaged", count: 231 },
  { label: "Sealed", value: "sealed", count: 3421 },
];

const rarityFilters = [
  { label: "Common", value: "common", count: 2341 },
  { label: "Uncommon", value: "uncommon", count: 1987 },
  { label: "Rare", value: "rare", count: 2104 },
  { label: "Holo Rare", value: "holo_rare", count: 3421 },
  { label: "Ultra Rare", value: "ultra_rare", count: 876 },
  { label: "Secret Rare", value: "secret_rare", count: 432 },
];

const setFilters = [
  { label: "Paldea Fates", value: "sv3pt5", count: 891 },
  { label: "Paldea Evolved", value: "sv3", count: 1243 },
  { label: "Obsidian Flames", value: "sv2", count: 1102 },
  { label: "Scarlet & Violet", value: "sv1", count: 987 },
  { label: "Crown Zenith", value: "swsh12", count: 1567 },
  { label: "Lost Origin", value: "swsh11", count: 1432 },
];

const typeFilters = [
  { label: "Fire", value: "fire", count: 567 },
  { label: "Water", value: "water", count: 634 },
  { label: "Grass", value: "grass", count: 489 },
  { label: "Electric", value: "electric", count: 521 },
  { label: "Psychic", value: "psychic", count: 478 },
  { label: "Fighting", value: "fighting", count: 398 },
];

const energyTypeFilters = [
  { label: "Fire Energy", value: "fire_energy", count: 234 },
  { label: "Water Energy", value: "water_energy", count: 267 },
  { label: "Grass Energy", value: "grass_energy", count: 198 },
  { label: "Lightning Energy", value: "lightning_energy", count: 212 },
  { label: "Psychic Energy", value: "psychic_energy", count: 189 },
];

export function CategoryPage({ slug = "singles" }: { slug?: string }) {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("featured");

  const category = categoryData[slug] || { ...defaultCategory, title: slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()) };

  const toggleFilter = (value: string) => {
    setActiveFilters((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  };

  const clearAllFilters = () => setActiveFilters([]);

  const getFilterLabel = (value: string) => {
    const all = [...priceFilters, ...conditionFilters, ...rarityFilters, ...setFilters, ...typeFilters, ...energyTypeFilters];
    return all.find((f) => f.value === value)?.label || value;
  };

  return (
    <MainLayout>
      {/* Hero Section - White Background */}
      <section className="relative overflow-hidden bg-gradient-to-r from-gray-50 to-white border-b border-gray-100">
        <div className="container mx-auto px-4 py-10">
          <div className="flex items-center justify-between">
            {/* Left Content */}
            <div className="flex-1 max-w-xl z-10">
              {/* Breadcrumb */}
              <nav className="mb-4 flex items-center gap-1.5 text-sm text-gray-500">
                <Link href="/" className="hover:text-gray-900 transition-colors">Home</Link>
                <ChevronRight className="h-3 w-3" />
                <Link href="/category/pokemon" className="hover:text-gray-900 transition-colors">Pokemon</Link>
                <ChevronRight className="h-3 w-3" />
                <span className="text-gray-900 font-medium">{category.title}</span>
              </nav>

              <h1 className="text-5xl font-black uppercase tracking-tight text-gray-900">
                {category.title}
              </h1>
              <p className="mt-3 max-w-lg text-gray-600">
                {category.description}
              </p>
            </div>

            {/* Right - Card Images */}
            <div className="relative h-56 w-80 hidden lg:block">
              {category.images.length > 0 ? (
                <>
                  <div className="absolute right-0 top-0 h-48 w-32 rotate-6 overflow-hidden rounded-xl shadow-xl z-30">
                    <img src={category.images[0]} alt="" className="h-full w-full object-contain bg-white" loading="lazy" />
                  </div>
                  <div className="absolute right-24 top-2 h-48 w-32 -rotate-3 overflow-hidden rounded-xl shadow-lg z-20">
                    <img src={category.images[1] || category.images[0]} alt="" className="h-full w-full object-contain bg-white" loading="lazy" />
                  </div>
                  <div className="absolute right-48 top-4 h-48 w-32 rotate-12 overflow-hidden rounded-xl shadow-md z-10 opacity-80">
                    <img src={category.images[2] || category.images[0]} alt="" className="h-full w-full object-contain bg-white" loading="lazy" />
                  </div>
                </>
              ) : (
                <>
                  <div className="absolute right-0 top-0 h-48 w-32 rotate-6 overflow-hidden rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 shadow-xl z-30 flex items-center justify-center">
                    <span className="text-4xl">📦</span>
                  </div>
                  <div className="absolute right-24 top-2 h-48 w-32 -rotate-3 overflow-hidden rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 shadow-lg z-20 flex items-center justify-center">
                    <span className="text-4xl">🏆</span>
                  </div>
                </>
              )}
            </div>

            {/* Stats Card */}
            <div className="shrink-0 ml-8">
              <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-lg">
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50">
                    <CheckCircle className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-black text-gray-900">{category.cardCount.toLocaleString()}</p>
                    <p className="text-xs text-gray-500">Cards Available</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 pt-3 border-t border-gray-100">
                  <Shield className="h-4 w-4 text-green-600" />
                  <span className="text-sm font-semibold text-gray-700">100% Authentic</span>
                </div>
                <p className="text-[11px] text-gray-400 ml-6">Every card is verified</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="sticky top-[105px] z-40 border-b border-gray-200 bg-white shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 py-3 overflow-x-auto">
            {/* Filters Button */}
            <button className="flex shrink-0 items-center gap-2 rounded-lg border-2 border-gray-900 bg-gray-900 px-4 py-2 text-sm font-bold text-white hover:bg-gray-800">
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </button>

            {/* Condition Dropdown */}
            <div className="relative shrink-0">
              <button className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:border-gray-300">
                Condition
                {activeFilters.some((f) => conditionFilters.some((c) => c.value === f)) && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#dc2626] text-[10px] text-white">
                    {activeFilters.filter((f) => conditionFilters.some((c) => c.value === f)).length}
                  </span>
                )}
              </button>
            </div>

            {/* Price Dropdown */}
            <button className="flex shrink-0 items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:border-gray-300">
              Price
            </button>

            {/* Rarity Dropdown */}
            <button className="flex shrink-0 items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:border-gray-300">
              Rarity
            </button>

            {/* Set Dropdown */}
            <button className="flex shrink-0 items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:border-gray-300">
              Set
            </button>

            {/* Type Dropdown */}
            <button className="flex shrink-0 items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:border-gray-300">
              Type
            </button>

            {/* Energy Type Dropdown */}
            <button className="flex shrink-0 items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:border-gray-300">
              Energy Type
            </button>

            {/* Clear All */}
            {activeFilters.length > 0 && (
              <button
                onClick={clearAllFilters}
                className="flex shrink-0 items-center gap-1 text-sm font-semibold text-[#dc2626] hover:underline"
              >
                Clear all
                <X className="h-4 w-4" />
              </button>
            )}

            {/* Sort */}
            <div className="ml-auto flex shrink-0 items-center gap-3">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Sort by: Featured" />
                </SelectTrigger>
                <SelectContent>
                  {SORT_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      Sort by: {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <div className="flex items-center rounded-lg border border-gray-200">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`flex h-9 w-9 items-center justify-center rounded-l-lg transition-colors ${
                    viewMode === "grid" ? "bg-gray-100 text-gray-900" : "text-gray-400 hover:text-gray-600"
                  }`}
                >
                  <Grid3X3 className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`flex h-9 w-9 items-center justify-center rounded-r-lg transition-colors ${
                    viewMode === "list" ? "bg-gray-100 text-gray-900" : "text-gray-400 hover:text-gray-600"
                  }`}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Active Filters + Results Count */}
      <section className="border-b border-gray-100 bg-gray-50">
        <div className="container mx-auto flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2 flex-wrap">
            {activeFilters.length > 0 && (
              <span className="text-sm text-gray-500">Active filters:</span>
            )}
            {activeFilters.map((filter) => (
              <button
                key={filter}
                onClick={() => toggleFilter(filter)}
                className="flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-medium text-gray-700 hover:border-gray-300"
              >
                {getFilterLabel(filter)}
                <X className="h-3 w-3 text-gray-400" />
              </button>
            ))}
            {activeFilters.length > 0 && (
              <button
                onClick={clearAllFilters}
                className="text-xs font-semibold text-[#dc2626] hover:underline"
              >
                Clear all
              </button>
            )}
          </div>
          <p className="text-sm text-gray-500">
            Showing <span className="font-semibold text-gray-900">1-24</span> of{" "}
            <span className="font-semibold text-gray-900">{category.cardCount.toLocaleString()}</span> results
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="container mx-auto px-4 py-8">
        <div
          className={
            viewMode === "grid"
              ? "grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
              : "space-y-3"
          }
        >
          {category.products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>

        {/* Pagination */}
        <div className="mt-10 flex items-center justify-center gap-2">
          <Button variant="outline" disabled className="text-sm">
            Previous
          </Button>
          <Button className="h-9 w-9 bg-[#dc2626] text-white hover:bg-[#b91c1c]" size="sm">
            1
          </Button>
          <Button variant="outline" size="sm" className="h-9 w-9">2</Button>
          <Button variant="outline" size="sm" className="h-9 w-9">3</Button>
          <span className="text-gray-400">...</span>
          <Button variant="outline" size="sm" className="h-9 w-9">10</Button>
          <Button variant="outline" className="text-sm">
            Next
          </Button>
        </div>
      </section>

      {/* Bottom Trust Bar */}
      <section className="border-t border-gray-200 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-5 overflow-x-auto">
            {[
              { icon: Shield, title: "100% Authentic", desc: "Every card is verified", color: "text-green-600" },
              { icon: Truck, title: "Ships Today", desc: "Order by 3PM EST", color: "text-blue-600" },
              { icon: CreditCard, title: "Secure Payments", desc: "Your data is protected", color: "text-purple-600" },
              { icon: Award, title: "Top Rated Seller", desc: "4.9/5 from 10,000+ orders", color: "text-amber-600" },
              { icon: RotateCcw, title: "Easy Returns", desc: "30-day return policy", color: "text-orange-600" },
            ].map((item) => (
              <div key={item.title} className="flex items-center gap-3 shrink-0 px-4">
                <div className={`flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 ${item.color}`}>
                  <item.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">{item.title}</p>
                  <p className="text-[11px] text-gray-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
