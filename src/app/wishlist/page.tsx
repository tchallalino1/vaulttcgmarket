"use client";

import { Heart, ShoppingCart, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MainLayout } from "@/components/layout/main-layout";
import { formatPrice } from "@/lib/utils";
import Link from "next/link";

const wishlistItems = [
  { id: "1", name: "Charizard ex", cardNumber: "234/091", price: 299.99, setCode: "sv3pt5", apiNumber: "234" },
  { id: "2", name: "Pikachu ex", cardNumber: "238/091", price: 199.99, setCode: "sv3pt5", apiNumber: "238" },
  { id: "3", name: "Mewtwo VSTAR", cardNumber: "031/078", price: 44.99, setCode: "pgo", apiNumber: "031" },
];

export default function WishlistPage() {
  if (wishlistItems.length === 0) {
    return (
      <MainLayout>
        <div className="container mx-auto px-4 py-16 text-center">
          <Heart className="mx-auto mb-4 h-16 w-16 text-muted-foreground" />
          <h1 className="mb-2 text-2xl font-bold">Your Wishlist is Empty</h1>
          <p className="mb-6 text-muted-foreground">
            Save your favorite products to your wishlist.
          </p>
          <Button asChild>
            <Link href="/">Browse Products</Link>
          </Button>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="mb-8 text-3xl font-bold">Wishlist</h1>

        <div className="space-y-4">
          {wishlistItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 rounded-lg border bg-background p-4"
            >
              <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-gradient-to-br from-gray-100 to-gray-200">
                <img
                  src={`https://images.pokemontcg.io/${item.setCode}/${item.apiNumber}.png`}
                  alt={item.name}
                  className="h-full w-full object-contain p-1"
                  loading="lazy"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = "none";
                  }}
                />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-sm text-muted-foreground">{item.cardNumber}</p>
              </div>
              <span className="text-lg font-bold text-primary">
                {formatPrice(item.price)}
              </span>
              <div className="flex items-center gap-2">
                <Button size="sm">
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Add to Cart
                </Button>
                <Button size="sm" variant="ghost">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
