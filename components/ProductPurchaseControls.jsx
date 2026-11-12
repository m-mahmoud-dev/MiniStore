"use client";

import React from "react";
import { useCart } from "@/context/CartContext";
import { Minus, Plus, ShoppingCart } from "lucide-react";

export function ProductPurchaseControls({ product }) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = React.useState(1);

  const handleAddToCart = () => {
    addItem({ ...product, quantity });
  };

  return (
    <div className="border-t border-gray-100 pt-6 space-y-4">
      <div>
        <label className="block text-sm font-medium text-black mb-2">
          Quantity
        </label>
        <div className="flex items-center gap-2 border border-gray-200 rounded-lg overflow-hidden w-32">
          <button
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            disabled={quantity <= 1}
            className="flex h-10 w-10 items-center justify-center text-gray-600 disabled:text-gray-400 disabled:bg-gray-100 hover:bg-gray-50 transition-colors"
          >
            <Minus size={18} />
          </button>
          <span className="px-3 text-sm font-medium text-black">{quantity}</span>
          <button
            onClick={() => setQuantity((q) => q + 1)}
            className="flex h-10 w-10 items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors"
          >
            <Plus size={18} />
          </button>
          </div>
      </div>

      <button
        onClick={handleAddToCart}
        className="w-full inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 bg-black text-white hover:bg-[#1a1a1a] focus:ring-black disabled:opacity-50 disabled:pointer-events-none"
      >
        <ShoppingCart size={16} /> Add to Cart
      </button>
    </div>
  );
}
