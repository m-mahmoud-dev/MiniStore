"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { ShoppingCart } from "lucide-react";

export function ProductCard({ product }) {
  const { addItem } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
  };

  return (
    <article
      className="rounded-2xl border border-gray-100 bg-white shadow-sm transition-all hover:shadow-md hover:-translate-y-1 duration-200 p-5 flex flex-col"
    >
      <div className="relative h-64 overflow-hidden rounded-xl bg-gray-100 mb-4">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
          className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        {product.featured && (
          <span className="absolute top-3 left-3 inline-flex items-center rounded-full bg-black text-white text-[10px] font-bold px-2 py-1 uppercase tracking-tighter">
            Featured
          </span>
        )}
        <button
          onClick={handleAddToCart}
          className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-black text-white shadow-lg opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200"
          aria-label={`Add ${product.name} to cart`}
        >
          <ShoppingCart size={16} />
        </button>
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">
          {product.category}
        </p>
        <Link
          href={`/products/${product.slug || product._id}`}
          className="text-base font-semibold text-black group-hover:text-black/80 hover:underline decoration-black/20 decoration-underline decoration-dotted"
        >
          {product.name}
        </Link>
        <div className="mt-auto flex items-baseline gap-2">
          <span className="text-lg font-bold text-black">
            ${product.price.toLocaleString()}
          </span>
          {product.stock > 0 ? (
            <span className="text-xs font-medium text-green-700">In stock</span>
          ) : (
            <span className="text-xs font-medium text-red-600">Out of stock</span>
          )}
        </div>
      </div>

      <button
        onClick={handleAddToCart}
        className="mt-4 w-full inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 border border-black bg-transparent text-black hover:bg-black hover:text-white focus:ring-black disabled:opacity-50 disabled:pointer-events-none"
        disabled={product.stock === 0}
      >
        {product.stock === 0 ? "Sold Out" : "Add to Cart"}
      </button>
    </article>
  );
}
