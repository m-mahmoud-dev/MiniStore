"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { ChevronLeft, Heart } from "lucide-react";

export default function CartPage() {
  const { items, itemCount, subtotal, removeItem, updateQuantity, clearCart } = useCart();

  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="bg-white border-b border-gray-100">
        <div className="container section py-8">
          <div className="flex items-center gap-3 mb-6">
            <Link href="/" className="text-sm text-gray-500 hover:text-black transition-colors">
              <ChevronLeft size={16} className="mr-2" /> Continue Shopping
            </Link>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Shopping Cart</h1>
          <p className="text-gray-500">
            You have {itemCount} item{itemCount !== 1 ? "s" : ""} in your cart
          </p>
        </div>
      </section>

      {/* Cart Content */}
      <section className="bg-gray-50">
        <div className="container section">
          {itemCount === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gray-100 mb-6">
                <Heart className="h-10 w-10 text-gray-400" />
              </div>
              <h2 className="text-2xl font-bold text-black mb-2">Your cart is empty</h2>
              <p className="text-gray-500 mb-8 max-w-xs">
                Looks like you haven&apos;t added anything to your cart yet.
              </p>
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 bg-black text-white hover:bg-[#1a1a1a] focus:ring-black"
              >
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="grid lg:grid-cols-4 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-3 space-y-4">
                {items.map((item) => (
                  <div
                    key={item._id}
                    className="flex items-center gap-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm"
                  >
                    <div className="relative h-24 w-24 flex-shrink-0 rounded-xl overflow-hidden bg-gray-100">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-black truncate">{item.name}</p>
                      <p className="text-sm text-gray-500">${item.price.toLocaleString()} each</p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <div className="flex items-center gap-2 border border-gray-200 rounded-lg overflow-hidden">
                        <button
                          onClick={() => updateQuantity(item._id, Math.max(1, (item.quantity || 1) - 1))}
                          className="flex h-8 w-8 items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors"
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span className="px-3 text-sm font-medium text-black">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item._id, (item.quantity || 1) + 1)}
                          className="flex h-8 w-8 items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item._id)}
                        className="text-sm text-red-600 hover:text-red-800 font-medium transition-colors"
                        aria-label="Remove item"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm sticky top-8">
                  <h2 className="text-lg font-bold text-black mb-6">Order Summary</h2>
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Subtotal ({itemCount} items)</span>
                      <span className="font-medium text-black">${subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Shipping</span>
                      <span className="font-medium text-green-700">Free</span>
                    </div>
                    <div className="flex justify-between text-sm font-bold text-black pt-3 border-t border-gray-100">
                      <span>Total</span>
                      <span>${subtotal.toLocaleString()}</span>
                    </div>
                  </div>
                  <button
                    onClick={clearCart}
                    className="w-full py-3 rounded-lg border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors mb-4"
                  >
                    Clear Cart
                  </button>
                  <Link
                    href="/checkout"
                    className="inline-flex items-center justify-center w-full rounded-lg px-6 py-3 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 bg-black text-white hover:bg-[#1a1a1a] focus:ring-black"
                  >
                    Checkout
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
