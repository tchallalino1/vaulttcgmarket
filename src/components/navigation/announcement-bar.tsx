"use client";

import { X } from "lucide-react";
import { useState } from "react";

export function AnnouncementBar() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="relative bg-[#dc2626] text-white">
      <div className="container mx-auto flex items-center justify-center px-4 py-1.5 text-xs">
        <span className="text-center font-medium">
          Free shipping on orders over $75! Use code{" "}
          <span className="font-bold">VAULT10</span> for 10% off your first
          order.
        </span>
        <button
          className="absolute right-3 top-1/2 -translate-y-1/2 text-white/80 hover:text-white"
          onClick={() => setIsVisible(false)}
          aria-label="Close announcement"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
