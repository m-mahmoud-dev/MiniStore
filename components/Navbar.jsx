"use client";

import React from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import {
  Menu,
  X,
  ShoppingCart,
  Search,
} from "lucide-react";

export function Navbar() {
  const { itemCount } = useCart();
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [searchOpen, setSearchOpen] = React.useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/[97%]">
      <div className="container flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 lg:gap-0">
        {/* Brand */}
        <div className="flex items-center gap-2 py-4 lg:py-0">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-black text-white font-bold text-sm">
              M
            </span>
            <span className="font-bold text-xl tracking-tight">MiniStore</span>
          </Link>
        </div>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-8 text-sm font-medium text-gray-600">
          <Link href="/" className="text-black">
            Home
          </Link>
          <Link href="/products" className="text-black">
            Shop
          </Link>
          <a href="/admin" className="text-black">
            Admin
          </a>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4 py-4 lg:py-0">
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 transition-colors"
            aria-label="Search"
          >
            <Search size={18} />
          </button>
          <Link
            href="/cart"
            className="relative rounded-lg p-2 text-gray-600 hover:bg-gray-100 transition-colors"
            aria-label={`Shopping cart (${itemCount} items)`}
          >
            <ShoppingCart size={18} />
            {itemCount > 0 && (
              <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-black text-white text-[10px] font-bold">
                {itemCount}
              </span>
            )}
          </Link>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden rounded-lg p-2 text-gray-600 hover:bg-gray-100 transition-colors"
            aria-label="Menu"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white">
          <div className="container py-6 space-y-4">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="block px-4 py-3 text-sm font-medium text-black hover:bg-gray-50 rounded-lg transition-colors"
            >
              Home
            </Link>
            <Link
              href="/products"
              onClick={() => setMenuOpen(false)}
              className="block px-4 py-3 text-sm font-medium text-black hover:bg-gray-50 rounded-lg transition-colors"
            >
              Shop
            </Link>
            <a
              href="/admin"
              onClick={() => setMenuOpen(false)}
              className="block px-4 py-3 text-sm font-medium text-black hover:bg-gray-50 rounded-lg transition-colors"
            >
              Admin
            </a>
            <Link
              href="/cart"
              onClick={() => setMenuOpen(false)}
              className="block px-4 py-3 text-sm font-medium text-black hover:bg-gray-50 rounded-lg transition-colors flex items-center gap-3"
            >
              <ShoppingCart size={16} />
              Cart <span className="ml-auto">{itemCount}</span>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
