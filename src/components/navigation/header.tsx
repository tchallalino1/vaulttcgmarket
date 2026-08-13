"use client";

import Link from "next/link";
import {
  Search,
  Heart,
  ShoppingCart,
  User,
  Menu,
  ChevronDown,
  Grid3X3,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useCartStore } from "@/features/cart/store";
import { CATEGORIES } from "@/constants";

export function Header() {
  const itemCount = useCartStore((state) => state.getItemCount());

  return (
    <header className="sticky top-0 z-50 bg-[#1a1a2e] text-white">
      <div className="container mx-auto flex items-center gap-3 px-4 py-3">
        {/* Logo + All Categories Button */}
        <div className="flex items-center gap-2">
          <Link href="/" className="flex shrink-0 items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded bg-white font-bold text-[#1a1a2e] text-lg">
              V
            </div>
            <div className="hidden sm:block leading-tight">
              <div className="text-xl font-black tracking-tight">
                VAULT<span className="text-[#dc2626]">TCG</span>
              </div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-gray-400">
                Market
              </div>
            </div>
          </Link>
          <Link href="/categories" className="hidden lg:flex items-center gap-2 rounded-lg bg-[#dc2626] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#b91c1c] transition-colors">
            <Grid3X3 className="h-4 w-4" />
            ALL CATEGORIES
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden text-white hover:bg-white/10"
        >
          <Menu className="h-6 w-6" />
        </Button>

        {/* Search Bar */}
        <div className="hidden flex-1 max-w-[640px] lg:block">
          <div className="flex items-stretch overflow-hidden rounded-lg bg-white shadow-sm">
            <div className="relative">
              <select className="h-full appearance-none border-r border-gray-200 bg-white px-4 pr-8 text-sm font-semibold text-gray-700 outline-none cursor-pointer rounded-l-lg">
                {CATEGORIES.map((cat) => (
                  <option key={cat.slug} value={cat.slug}>
                    {cat.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3 w-3 -translate-y-1/2 text-gray-500" />
            </div>
            <Input
              type="search"
              placeholder="Search for cards, sets, products..."
              className="h-11 w-full rounded-none border-0 bg-white text-foreground placeholder:text-gray-500 focus-visible:ring-0 focus-visible:ring-offset-0"
            />
            <Button className="h-11 rounded-none rounded-r-lg bg-[#dc2626] px-6 hover:bg-[#b91c1c]">
              <Search className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Right Actions */}
        <div className="ml-auto flex items-center gap-4">
          {/* Currency */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="hidden flex-col items-center text-gray-300 hover:text-white sm:flex">
                <span className="text-[10px] leading-tight">Currency</span>
                <div className="flex items-center gap-0.5">
                  <span className="text-xs font-semibold">USD</span>
                  <ChevronDown className="h-3 w-3" />
                </div>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>USD</DropdownMenuItem>
              <DropdownMenuItem>EUR</DropdownMenuItem>
              <DropdownMenuItem>GBP</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Account */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="hidden flex-col items-start text-gray-300 hover:text-white sm:flex">
                <span className="text-[10px] leading-tight">Login / Sign Up</span>
                <div className="flex items-center gap-1">
                  <User className="h-3.5 w-3.5" />
                  <span className="text-xs font-semibold">My Account</span>
                </div>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem asChild>
                <Link href="/login">Login</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/register">Register</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Wishlist */}
          <Link href="/wishlist" className="relative hidden flex-col items-center text-gray-300 hover:text-white sm:flex">
            <Heart className="h-5 w-5" />
            <span className="text-[10px] font-semibold">Wishlist</span>
          </Link>

          {/* Cart */}
          <Link href="/cart" className="relative flex flex-col items-center text-gray-300 hover:text-white">
            <div className="relative">
              <ShoppingCart className="h-5 w-5" />
              {itemCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#dc2626] text-[9px] font-bold text-white">
                  {itemCount}
                </span>
              )}
            </div>
            <span className="text-[10px] font-semibold">Cart</span>
          </Link>
        </div>
      </div>

      {/* Mobile Search */}
      <div className="border-t border-gray-700 px-4 py-3 lg:hidden">
        <div className="flex items-stretch overflow-hidden rounded-lg">
          <Input
            type="search"
            placeholder="Search for cards, sets, products..."
            className="h-10 border-0 bg-white text-foreground placeholder:text-gray-500 focus-visible:ring-0 focus-visible:ring-offset-0"
          />
          <Button className="h-10 rounded-l-none bg-[#dc2626] px-4 hover:bg-[#b91c1c]">
            <Search className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}
