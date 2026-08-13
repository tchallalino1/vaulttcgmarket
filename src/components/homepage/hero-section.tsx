"use client";

import { useState, useEffect, useCallback } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ShoppingCart,
  Heart,
  Star,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/utils";

const slides = [
  {
    id: 1,
    eyebrow: "Pokemon Trading Card Game",
    collection: "Scarlet & Violet",
    headline: "Obsidian Flames",
    subtitle: "New Release",
    date: "November 14th",
    description:
      "Unleash the power of Darkness and Fire with over 190 new cards including Charizard ex, Pidgeot ex, and more.",
    cta: "Pre-Order Now",
    ctaSecondary: "View Collection",
    href: "/category/sealed-products",
    hrefSecondary: "/category/singles",
  },
  {
    id: 2,
    eyebrow: "Pokemon Trading Card Game",
    collection: "Sword & Shield",
    headline: "Crown Zenith",
    subtitle: "Special Collection",
    date: "Limited Edition",
    description:
      "The ultimate Sword & Shield collection featuring over 240 cards with stunning artwork and powerful VSTAR cards.",
    cta: "Shop Now",
    ctaSecondary: "View Gallery",
    href: "/category/sealed-products",
    hrefSecondary: "/category/singles",
  },
  {
    id: 3,
    eyebrow: "Pokemon Trading Card Game",
    collection: "Special Collection",
    headline: "151 Booster Bundle",
    subtitle: "Kanto Classics",
    date: "In Stock Now",
    description:
      "Catch all 151 original Pokemon with this curated collection featuring Charizard, Blastoise, Venusaur and more.",
    cta: "Explore Now",
    ctaSecondary: "See All Sets",
    href: "/category/sealed-products",
    hrefSecondary: "/category/singles",
  },
];

const featuredProducts = [
  {
    id: "1",
    name: "Charizard ex",
    cardNumber: "234/091",
    setCode: "sv3pt5",
    set: "Paldea Fates",
    condition: "Near Mint",
    rarity: "Ultra Rare",
    price: 299.99,
    originalPrice: 349.99,
    rating: 5,
    reviews: 24,
    badge: "new" as const,
    isOnSale: true,
  },
  {
    id: "2",
    name: "Pikachu ex",
    cardNumber: "238/091",
    setCode: "sv3pt5",
    set: "Paldea Fates",
    condition: "Near Mint",
    rarity: "Ultra Rare",
    price: 199.99,
    originalPrice: null,
    rating: 5,
    reviews: 18,
    badge: "hot" as const,
    isOnSale: false,
  },
  {
    id: "3",
    name: "Gengar ex",
    cardNumber: "104/091",
    setCode: "sv3pt5",
    set: "Paldea Fates",
    condition: "Near Mint",
    rarity: "Ultra Rare",
    price: 89.99,
    originalPrice: null,
    rating: 4,
    reviews: 12,
    badge: null,
    isOnSale: false,
  },
  {
    id: "4",
    name: "Mewtwo VSTAR",
    cardNumber: "031/078",
    setCode: "pgo",
    set: "Pokemon GO",
    condition: "Near Mint",
    rarity: "Rare Holo",
    price: 44.99,
    originalPrice: 59.99,
    rating: 5,
    reviews: 31,
    badge: "sale" as const,
    isOnSale: true,
  },
];

function HeroCardImage({ name, setCode, cardNumber }: { name: string; setCode?: string; cardNumber?: string }) {
  const cardData: Record<string, { gradient: string; icon: string; fallback: string }> = {
    "Charizard": { gradient: "from-orange-500 via-red-500 to-orange-600", icon: "🔥", fallback: "https://images.pokemontcg.io/sv3pt5/234.png" },
    "Pikachu": { gradient: "from-yellow-400 via-amber-400 to-yellow-500", icon: "⚡", fallback: "https://images.pokemontcg.io/sv3pt5/238.png" },
    "Gengar": { gradient: "from-purple-500 via-violet-500 to-purple-600", icon: "👻", fallback: "https://images.pokemontcg.io/sv3pt5/104.png" },
    "Mewtwo": { gradient: "from-pink-400 via-fuchsia-400 to-pink-500", icon: "🔮", fallback: "https://images.pokemontcg.io/pgo/031.png" },
    "default": { gradient: "from-gray-400 via-gray-500 to-gray-400", icon: "🃏", fallback: "" },
  };

  const cardName = name.split(" ")[0];
  const data = cardData[cardName] || cardData.default;

  const apiUrl = setCode && cardNumber
    ? `https://images.pokemontcg.io/${setCode}/${cardNumber.split("/")[0]}.png`
    : data.fallback;

  return (
    <div className={`relative h-full w-full bg-gradient-to-br ${data.gradient} rounded-xl overflow-hidden shadow-2xl`}>
      <div className="absolute inset-[3px] rounded-[10px] border-2 border-white/30" />
      <div className="absolute inset-[6px] rounded-lg border border-white/20" />
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.3) 0%, transparent 50%),
                           radial-gradient(circle at 70% 70%, rgba(255,255,255,0.2) 0%, transparent 50%)`
        }} />
      </div>
      {apiUrl ? (
        <img
          src={apiUrl}
          alt={`${name} Pokemon Card ${cardNumber || ""}`}
          className="absolute inset-0 h-full w-full object-contain p-4 drop-shadow-2xl"
          loading="lazy"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.style.display = "none";
            const parent = target.parentElement;
            if (parent) {
              const fallback = document.createElement("div");
              fallback.className = "absolute inset-0 flex items-center justify-center";
              fallback.innerHTML = `<span class="text-7xl drop-shadow-lg">${data.icon}</span>`;
              parent.appendChild(fallback);
            }
          }}
        />
      ) : (
        <div className="absolute inset-x-4 top-16 bottom-28 rounded-lg bg-black/20 flex items-center justify-center">
          <span className="text-7xl drop-shadow-lg">{data.icon}</span>
        </div>
      )}
      <div className="absolute left-4 right-4 top-4 flex items-center justify-between z-10">
        <div className="bg-black/40 backdrop-blur-sm rounded px-3 py-1">
          <span className="text-[11px] font-bold text-white uppercase tracking-wide">{name}</span>
        </div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-white/5 pointer-events-none" />
    </div>
  );
}

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentProduct, setCurrentProduct] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const nextSlide = useCallback(() => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
      setIsTransitioning(false);
    }, 300);
  }, []);

  const prevSlide = useCallback(() => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
      setIsTransitioning(false);
    }, 300);
  }, []);

  const goToSlide = useCallback((index: number) => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentSlide(index);
      setIsTransitioning(false);
    }, 300);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextSlide, 7000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  useEffect(() => {
    const productTimer = setInterval(() => {
      setCurrentProduct((prev) => (prev + 1) % featuredProducts.length);
    }, 5000);
    return () => clearInterval(productTimer);
  }, []);

  const slide = slides[currentSlide];
  const product = featuredProducts[currentProduct];

  return (
    <section
      aria-label="Hero banner"
      className="relative h-[600px] w-full overflow-hidden bg-[#0a0a0f]"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse at 20% 50%, #dc262612 0%, transparent 50%),
                         radial-gradient(ellipse at 80% 20%, #dc262608 0%, transparent 40%),
                         radial-gradient(ellipse at 60% 80%, #1a1a2e20 0%, transparent 50%),
                         linear-gradient(180deg, #0a0a0f 0%, #111827 50%, #0a0a0f 100%)`,
          }}
        />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute left-[10%] top-[20%] h-[600px] w-[600px] rounded-full bg-[#dc262615] blur-3xl" />
          <div className="absolute bottom-[10%] right-[5%] h-[400px] w-[400px] rounded-full bg-[#dc262610] blur-3xl" />
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex h-full items-center">
        <div className="container mx-auto px-6">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_420px] xl:grid-cols-[1fr_480px]">
            {/* Left Content */}
            <article
              className={`transition-all duration-500 ${
                isTransitioning
                  ? "translate-x-[-20px] opacity-0"
                  : "translate-x-0 opacity-100"
              }`}
            >
              <div className="mb-4 flex items-center gap-2">
                <Sparkles className="h-3 w-3 text-[#dc2626]" aria-hidden="true" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-400">
                  {slide.eyebrow}
                </span>
              </div>

              <div className="mb-3">
                <span className="inline-block rounded-full bg-[#dc2626]/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#dc2626]">
                  {slide.collection}
                </span>
              </div>

              <h1 className="mb-4 text-3xl font-black uppercase leading-[0.9] text-white md:text-4xl lg:text-5xl">
                {slide.headline}
              </h1>

              <div className="mb-4 flex items-center gap-3">
                <span className="text-sm font-bold uppercase tracking-wide text-white">
                  {slide.subtitle}
                </span>
                <span className="h-1 w-1 rounded-full bg-gray-600" aria-hidden="true" />
                <span className="text-sm font-bold uppercase tracking-wide text-gray-400">
                  {slide.date}
                </span>
              </div>

              <p className="mb-6 max-w-md text-sm leading-relaxed text-gray-400">
                {slide.description}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Button
                  size="sm"
                  className="rounded-sm bg-[#dc2626] px-6 py-4 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-[#dc2626]/25 transition-all hover:bg-[#b91c1c] hover:shadow-[#dc2626]/40"
                  asChild
                >
                  <a href={slide.href}>{slide.cta}</a>
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="rounded-sm border-2 border-white/30 bg-white/10 px-6 py-4 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-sm hover:border-white hover:bg-white/20"
                  asChild
                >
                  <a href={slide.hrefSecondary}>{slide.ctaSecondary}</a>
                </Button>
              </div>

              <div className="mt-8 flex items-center gap-6">
                <div>
                  <p className="text-xl font-black text-white">500+</p>
                  <p className="text-[10px] text-gray-500">Card Sets</p>
                </div>
                <div className="h-8 w-px bg-gray-800" aria-hidden="true" />
                <div>
                  <p className="text-xl font-black text-white">10K+</p>
                  <p className="text-[10px] text-gray-500">Products</p>
                </div>
                <div className="h-8 w-px bg-gray-800" aria-hidden="true" />
                <div>
                  <p className="text-xl font-black text-white">50K+</p>
                  <p className="text-[10px] text-gray-500">Customers</p>
                </div>
              </div>
            </article>

            {/* Right Side - Featured Product Card */}
            <div className="hidden lg:block" aria-label="Featured product">
              <div className="relative">
                <article
                  className={`relative rounded-2xl border border-white/10 bg-white/5 p-5 shadow-2xl backdrop-blur-xl transition-all duration-500 ${
                    isTransitioning
                      ? "translate-x-[20px] opacity-0"
                      : "translate-x-0 opacity-100"
                  }`}
                >
                  {product.badge && (
                    <div className="absolute left-3 top-3 z-10">
                      <Badge
                        className={`text-[9px] font-bold uppercase ${
                          product.badge === "new"
                            ? "bg-blue-500"
                            : product.badge === "hot"
                            ? "bg-orange-500"
                            : "bg-[#dc2626]"
                        } text-white`}
                      >
                        {product.badge === "sale" ? "SALE" : product.badge}
                      </Badge>
                    </div>
                  )}

                  <button
                    className="absolute right-3 top-3 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-[#dc2626]"
                    aria-label={`Add ${product.name} to wishlist`}
                  >
                    <Heart className="h-3.5 w-3.5" />
                  </button>

                  {/* Product Image */}
                  <figure className="relative mb-3 flex h-48 items-center justify-center overflow-hidden rounded-xl">
                    <HeroCardImage name={product.name} setCode={product.setCode} cardNumber={product.cardNumber} />
                    {product.isOnSale && product.originalPrice && (
                      <div className="absolute bottom-2 right-2 rounded bg-[#dc2626] px-2 py-1 text-[9px] font-bold text-white z-10">
                        SAVE {formatPrice(product.originalPrice - product.price)}
                      </div>
                    )}
                  </figure>

                  <div className="space-y-2">
                    <div>
                      <h3 className="text-sm font-bold text-white">
                        {product.name}
                      </h3>
                      <p className="text-[10px] text-gray-400">
                        {product.cardNumber} • {product.set}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-white/10 px-2 py-0.5 text-[9px] font-medium text-gray-300">
                        {product.condition}
                      </span>
                      <span className="rounded-full bg-white/10 px-2 py-0.5 text-[9px] font-medium text-gray-300">
                        {product.rarity}
                      </span>
                    </div>

                    <div className="flex items-center gap-2" aria-label={`Rating: ${product.rating} out of 5 stars`}>
                      <div className="flex" aria-hidden="true">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-3 w-3 ${
                              i < product.rating
                                ? "fill-yellow-400 text-yellow-400"
                                : "fill-gray-700 text-gray-700"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-[10px] text-gray-500">
                        ({product.reviews})
                      </span>
                    </div>

                    <div className="flex items-baseline gap-2">
                      <span className="text-xl font-black text-white">
                        {formatPrice(product.price)}
                      </span>
                      {product.originalPrice && (
                        <span className="text-[10px] text-gray-500 line-through">
                          {formatPrice(product.originalPrice)}
                        </span>
                      )}
                    </div>

                    <div className="flex gap-2 pt-2">
                      <Button className="flex-1 rounded-sm bg-[#dc2626] py-4 text-[10px] font-bold hover:bg-[#b91c1c]">
                        <ShoppingCart className="mr-1.5 h-3 w-3" />
                        Add to Cart
                      </Button>
                      <Button
                        variant="outline"
                        className="rounded-sm border-gray-700 px-4 py-4 text-[10px] text-white hover:border-[#dc2626] hover:bg-[#dc2626]/10"
                      >
                        Buy Now
                      </Button>
                    </div>
                  </div>
                </article>

                {/* Floating Mini Cards */}
                <div className="absolute -bottom-3 -left-6 rounded-xl border border-white/10 bg-[#1a1a2e]/80 p-2.5 shadow-xl backdrop-blur-xl" aria-hidden="true">
                  <div className="flex items-center gap-2">
                    <div className="flex h-10 w-8 items-center justify-center rounded bg-gradient-to-br from-orange-500 to-red-600 text-sm shadow-lg">
                      🔥
                    </div>
                    <div>
                      <p className="text-[10px] font-semibold text-white">
                        Charizard ex
                      </p>
                      <p className="text-[9px] text-[#dc2626] font-bold">
                        {formatPrice(299.99)}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="absolute -right-3 -top-3 rounded-xl border border-white/10 bg-[#1a1a2e]/80 p-2.5 shadow-xl backdrop-blur-xl" aria-hidden="true">
                  <div className="flex items-center gap-2">
                    <div className="flex h-10 w-8 items-center justify-center rounded bg-gradient-to-br from-yellow-400 to-amber-500 text-sm shadow-lg">
                      ⚡
                    </div>
                    <div>
                      <p className="text-[10px] font-semibold text-white">
                        Pikachu ex
                      </p>
                      <p className="text-[9px] text-[#dc2626] font-bold">
                        {formatPrice(199.99)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <nav className="absolute bottom-6 left-0 right-0 z-20" aria-label="Hero slide navigation">
        <div className="container mx-auto flex items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <button
              onClick={prevSlide}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white transition-all hover:border-[#dc2626] hover:bg-[#dc2626]/10"
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={nextSlide}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white transition-all hover:border-[#dc2626] hover:bg-[#dc2626]/10"
              aria-label="Next slide"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="flex items-center gap-2" role="tablist">
            {slides.map((s, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className="group flex items-center gap-2"
                role="tab"
                aria-selected={index === currentSlide}
                aria-label={`Go to slide ${index + 1}: ${s.headline}`}
              >
                <div
                  className={`h-1 rounded-full transition-all duration-300 ${
                    index === currentSlide
                      ? "w-8 bg-[#dc2626]"
                      : "w-2 bg-gray-600 group-hover:w-4 group-hover:bg-gray-500"
                  }`}
                />
              </button>
            ))}
          </div>

          <div className="text-[10px] text-gray-500" aria-live="polite">
            <span className="font-bold text-white">
              {String(currentSlide + 1).padStart(2, "0")}
            </span>
            <span className="mx-1">/</span>
            <span>{String(slides.length).padStart(2, "0")}</span>
          </div>
        </div>
      </nav>
    </section>
  );
}
