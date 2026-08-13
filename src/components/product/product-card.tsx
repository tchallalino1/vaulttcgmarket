"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, ShoppingCart, Eye, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/utils";

export type ProductBadge = "new" | "hot" | "trending" | "sale" | "best_seller" | "low_stock" | null;

export interface ProductCardProps {
  id: string;
  name: string;
  cardNumber?: string;
  setCode?: string;
  setName?: string;
  condition?: string;
  price: number;
  compareAtPrice?: number;
  rating?: number;
  reviewCount?: number;
  badge?: ProductBadge;
  discountPercent?: number;
  productType?: "single" | "sealed" | "graded" | "accessory";
  slug?: string;
}

const gradients: Record<string, string> = {
  Charizard: "from-orange-500 via-red-500 to-orange-600",
  Pikachu: "from-yellow-400 via-amber-400 to-yellow-500",
  Gengar: "from-purple-500 via-violet-500 to-purple-600",
  Mewtwo: "from-pink-400 via-fuchsia-400 to-pink-500",
  Lugia: "from-slate-300 via-gray-200 to-slate-300",
  Umbreon: "from-gray-800 via-gray-700 to-gray-800",
  Eevee: "from-amber-700 via-yellow-600 to-amber-700",
  Mew: "from-pink-300 via-fuchsia-300 to-pink-400",
  Rayquaza: "from-emerald-500 via-green-600 to-emerald-500",
  Darkrai: "from-gray-900 via-gray-800 to-gray-900",
  Arceus: "from-blue-400 via-white to-blue-400",
  Cubone: "from-amber-600 via-yellow-700 to-amber-600",
  default: "from-gray-400 via-gray-500 to-gray-400",
};

function CardImage({
  name,
  setCode,
  cardNumber,
  productType,
}: {
  name: string;
  setCode?: string;
  cardNumber?: string;
  productType?: string;
}) {
  const [imgError, setImgError] = useState(false);
  const cardName = name.split(" ")[0];
  const gradient = gradients[cardName] || gradients.default;

  if (productType === "sealed" || productType === "accessory") {
    return (
      <div className={`relative h-full w-full bg-gradient-to-br ${gradient} rounded-lg flex items-center justify-center overflow-hidden`}>
        <div className="absolute inset-[3px] rounded-md border-2 border-white/30" />
        <div className="absolute inset-[6px] rounded border border-white/20" />
        <div className="text-center z-10">
          <span className="text-5xl block mb-2">📦</span>
          <p className="text-[10px] font-bold text-white uppercase tracking-wide drop-shadow-lg max-w-[80%] mx-auto">{name.substring(0, 25)}</p>
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-white/5" />
      </div>
    );
  }

  if (productType === "graded") {
    return (
      <div className="relative h-full w-full bg-gradient-to-br from-yellow-500 via-amber-400 to-yellow-600 rounded-lg flex items-center justify-center overflow-hidden">
        <div className="absolute inset-[3px] rounded-md border-2 border-white/30" />
        <div className="absolute inset-[6px] rounded border border-white/20" />
        <div className="text-center z-10">
          <span className="text-5xl block mb-2">🏆</span>
          <p className="text-[10px] font-bold text-white uppercase tracking-wide drop-shadow-lg">Graded Card</p>
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-white/5" />
      </div>
    );
  }

  const apiUrl =
    setCode && cardNumber
      ? `https://images.pokemontcg.io/${setCode}/${cardNumber.split("/")[0]}.png`
      : "";

  if (apiUrl && !imgError) {
    return (
      <div className="relative h-full w-full flex items-center justify-center">
        <img
          src={apiUrl}
          alt={`${name} Pokemon Card ${cardNumber || ""}`}
          className="h-full w-full object-contain drop-shadow-lg transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
          onError={() => setImgError(true)}
        />
      </div>
    );
  }

  return (
    <div className={`relative h-full w-full bg-gradient-to-br ${gradient} rounded-lg flex items-center justify-center overflow-hidden`}>
      <div className="absolute inset-[3px] rounded-md border-2 border-white/30" />
      <div className="absolute inset-[6px] rounded border border-white/20" />
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.4) 0%, transparent 50%),
                           radial-gradient(circle at 70% 70%, rgba(255,255,255,0.2) 0%, transparent 50%)`
        }} />
      </div>
      <div className="absolute inset-x-3 top-12 bottom-20 rounded-lg bg-black/20 flex items-center justify-center z-10">
        <span className="text-6xl drop-shadow-lg">🃏</span>
      </div>
      <div className="absolute left-3 right-3 top-3 flex items-center justify-between z-10">
        <div className="bg-black/40 backdrop-blur-sm rounded px-2 py-1">
          <span className="text-[10px] font-bold text-white uppercase tracking-wide">{name.length > 18 ? name.substring(0, 18) + '...' : name}</span>
        </div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-white/5" />
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-50" />
    </div>
  );
}

function StarRating({ rating, count }: { rating: number; count: number }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`h-3.5 w-3.5 ${
              i < Math.floor(rating)
                ? "fill-yellow-400 text-yellow-400"
                : "fill-gray-200 text-gray-200"
            }`}
          />
        ))}
      </div>
      <span className="text-xs font-semibold text-gray-900">{rating}</span>
      <span className="text-xs text-gray-400">({count})</span>
    </div>
  );
}

function BadgeLabel({ badge }: { badge?: ProductBadge }) {
  if (!badge) return null;

  const config: Record<string, { label: string; className: string }> = {
    new: { label: "NEW", className: "bg-blue-500 text-white" },
    hot: { label: "HOT", className: "bg-orange-500 text-white" },
    trending: { label: "TRENDING", className: "bg-purple-500 text-white" },
    sale: { label: "SALE", className: "bg-[#dc2626] text-white" },
    best_seller: { label: "BEST SELLER", className: "bg-green-600 text-white" },
    low_stock: { label: "LOW STOCK", className: "bg-amber-500 text-white" },
  };

  const { label, className } = config[badge] || config.new;

  return (
    <Badge className={`absolute left-2 top-2 z-10 text-[10px] font-bold uppercase ${className}`}>
      {label}
    </Badge>
  );
}

export function ProductCard({
  id,
  name,
  cardNumber,
  setCode,
  setName,
  condition,
  price,
  compareAtPrice,
  rating = 4.8,
  reviewCount = 0,
  badge,
  discountPercent,
  productType = "single",
  slug,
}: ProductCardProps) {
  const productSlug = slug || name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition-all duration-200 hover:border-gray-300 hover:shadow-lg">
      <BadgeLabel badge={badge} />
      {discountPercent && !badge && (
        <Badge className="absolute left-2 top-2 z-10 bg-[#dc2626] text-[10px] font-bold text-white">
          {discountPercent}% OFF
        </Badge>
      )}

      <button
        className="absolute right-2 top-2 z-10 flex h-7 w-7 items-center justify-center rounded-full border border-gray-200 bg-white/90 text-gray-400 shadow-sm transition-all hover:border-[#dc2626] hover:text-[#dc2626]"
        aria-label={`Add ${name} to wishlist`}
      >
        <Heart className="h-3.5 w-3.5" />
      </button>

      <Link href={`/product/${productSlug}`} className="block">
        <figure className="relative aspect-square overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 p-2">
          <CardImage name={name} setCode={setCode} cardNumber={cardNumber} productType={productType} />
        </figure>
      </Link>

      <div className="flex flex-col p-3">
        {setName && (
          <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-500">
            {setName}
          </p>
        )}

        <Link href={`/product/${productSlug}`}>
          <h3 className="mt-0.5 line-clamp-1 text-sm font-bold text-gray-900 hover:text-[#dc2626] transition-colors">
            {name}
          </h3>
        </Link>
        {cardNumber && (
          <p className="text-xs text-gray-400 mt-0.5">{cardNumber}</p>
        )}

        {reviewCount > 0 && (
          <div className="mt-1.5">
            <StarRating rating={rating} count={reviewCount} />
          </div>
        )}

        {condition && (
          <div className="mt-1.5">
            <span className="inline-block rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-semibold text-green-700">
              {condition}
            </span>
          </div>
        )}

        <div className="mt-auto pt-2">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-black text-gray-900">{formatPrice(price)}</span>
            {compareAtPrice && (
              <span className="text-[10px] text-gray-400 line-through">
                {formatPrice(compareAtPrice)}
              </span>
            )}
          </div>
          <p className="mt-0.5 text-[10px] text-gray-400">
            Free shipping over $75
          </p>

          <div className="mt-2 flex gap-1.5">
            <Button
              className="flex-1 bg-[#dc2626] text-white hover:bg-[#b91c1c] font-semibold h-8 text-xs"
              size="sm"
            >
              <ShoppingCart className="mr-1 h-3 w-3" />
              Add to Cart
            </Button>
            <Link href={`/product/${productSlug}`}>
              <Button variant="outline" size="icon" className="h-8 w-8 shrink-0 border-gray-200 hover:border-gray-300">
                <Eye className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}