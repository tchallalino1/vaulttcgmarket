"use client";

import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";

export function SellYourCards() {
  return (
    <section className="py-8">
      <div className="container mx-auto px-4">
        <div className="overflow-hidden rounded-lg bg-[#1a1a2e]">
          <div className="grid items-center md:grid-cols-[1fr_1fr]">
            {/* Left Content */}
            <div className="p-8 md:p-10">
              <h2 className="mb-2 text-xl font-black uppercase tracking-wide text-white">
                Sell Your Cards
              </h2>
              <p className="mb-5 text-sm text-gray-300">
                Get the best value for your cards
              </p>
              <ul className="mb-6 space-y-2">
                {[
                  "Instant Offers",
                  "Fast Payments",
                  "No Listing Fees",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-white"
                  >
                    <CheckCircle className="h-4 w-4 text-[#dc2626]" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button
                className="bg-[#dc2626] px-6 text-sm font-bold uppercase tracking-wide hover:bg-[#b91c1c]"
              >
                Sell Now
              </Button>
            </div>

            {/* Right - Card Images */}
            <div className="hidden h-full min-h-[200px] items-center justify-center bg-gradient-to-r from-[#1a1a2e] via-[#2a1a3e] to-[#1a1a2e] p-8 md:flex">
              <div className="flex gap-4">
                {[
                  { setCode: "sv3pt5", apiNumber: "234" },
                  { setCode: "sv3pt5", apiNumber: "238" },
                  { setCode: "base1", apiNumber: "4" },
                ].map((card, i) => (
                  <div
                    key={i}
                    className="relative h-32 w-24 overflow-hidden rounded-lg bg-white/10 backdrop-blur-sm"
                  >
                    <img
                      src={`https://images.pokemontcg.io/${card.setCode}/${card.apiNumber}.png`}
                      alt="Pokemon card"
                      className="h-full w-full object-contain p-1"
                      loading="lazy"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = "none";
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
