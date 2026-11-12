"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { Search, X, ChevronLeft } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeader } from "@/components/SectionHeader";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [sort, setSort] = useState("");

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const query = new URLSearchParams();
      if (search) query.set("search", search);
      if (categoryFilter) query.set("category", categoryFilter);
      if (sort) query.set("sort", sort);

      const res = await fetch(`/api/products?${query.toString()}`, {
        cache: "no-store",
      });
      if (!res.ok) throw new Error("Failed to fetch products");
      const data = await res.json();
      setProducts(data.products || []);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, [search, categoryFilter, sort]);

  const fetchCategories = useCallback(async () => {
    try {
      const res = await fetch("/api/products", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      const cats = [
        ...new Set((data.products || []).map((p) => p.category)),
      ];
      setCategories(cats);
    } catch (err) {
      console.error("Failed to fetch categories", err);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchProducts();
    fetchCategories();
  }, [fetchProducts, fetchCategories]);

  const clearFilters = () => {
    setSearch("");
    setCategoryFilter("");
    setSort("");
  };

  const activeFilterCount =
    (search ? 1 : 0) + (categoryFilter ? 1 : 0) + (sort ? 1 : 0);

  return (
    <div className="flex flex-col">
      <section className="bg-white border-b border-gray-100">
        <div className="px-4 py-8 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-8">
              <div>
                <h1 className="text-3xl font-bold tracking-tight">
                  All Products
                </h1>
                <p className="text-gray-500">
                  Browse our collection of {products.length} products
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="block w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition-colors sm:w-48"
                >
                  <option value="">Featured</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                </select>
                <Link
                  href="/"
                  className="inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 border border-black bg-transparent text-black hover:bg-black hover:text-white focus:ring-black w-full sm:w-auto"
                >
                  ← Back to Home
                </Link>
              </div>
            </div>

            <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
              <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
                <div className="flex w-full flex-col md:flex-row md:items-center gap-4">
                  <div className="relative w-full md:w-80">
                    <Search
                      className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-gray-400"
                    />
                    <input
                      type="text"
                      placeholder="Search products by name..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="block w-full rounded-lg border border-gray-200 bg-white pl-10 pr-4 py-3 text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition-colors"
                    />
                  </div>
                  {categoryFilter && (
                    <button
                      onClick={() => setCategoryFilter("")}
                      className="inline-flex items-center rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 transition-colors"
                    >
                      <X className="size-4 mr-2" />
                      {categoryFilter}
                    </button>
                  )}
                  {sort && (
                    <button
                      onClick={() => setSort("")}
                      className="inline-flex items-center rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 transition-colors"
                    >
                      <X className="size-4 mr-2" />
                      Sort: {sort.replace("_", " ")}
                    </button>
                  )}
                  {activeFilterCount > 0 && (
                    <button
                      onClick={clearFilters}
                      className="ml-2 text-sm font-medium text-red-600 hover:text-red-800 transition-colors"
                    >
                      Clear all filters
                    </button>
                  )}
                </div>

                <div className="md:ml-auto flex gap-2">
                  <button
                    onClick={() => setCategoryFilter("")}
                    disabled={!categoryFilter}
                    className="px-4 py-2 rounded-lg border border-gray-200 text-sm font-medium text-gray-600 disabled:opacity-50 hover:bg-gray-50 transition-colors"
                  >
                    Clear Category
                  </button>
                  <button
                    onClick={() => setSort("")}
                    disabled={!sort}
                    className="px-4 py-2 rounded-lg border border-gray-200 text-sm font-medium text-gray-600 disabled:opacity-50 hover:bg-gray-50 transition-colors"
                  >
                    Clear Sort
                  </button>
                </div>
              </div>

              {categories.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-3">
                  <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 block">
                    Category
                  </label>
                  <button
                    onClick={() => setCategoryFilter("")}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      !categoryFilter
                        ? "bg-black text-white"
                        : "border border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    All
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setCategoryFilter(cat)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                        categoryFilter === cat
                          ? "bg-black text-white"
                          : "border border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50">
        <div className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-end mb-6">
              <div>
                <h2 className="text-3xl font-bold tracking-tight">Results</h2>
                <p className="text-gray-500">
                  Showing {products.length} product{products.length !== 1 ? "s" : ""}
                </p>
              </div>
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-20 text-gray-400">
                Loading products...
              </div>
            ) : error ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <p className="text-red-600 mb-4">{error}</p>
                <button
                  onClick={fetchProducts}
                  className="inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 border border-black bg-transparent text-black hover:bg-black hover:text-white focus:ring-black"
                >
                  Try again
                </button>
              </div>
            ) : products.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <p className="text-gray-500 text-lg mb-4">
                  No products found matching your filters.
                </p>
                <button
                  onClick={clearFilters}
                  className="inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 border border-black bg-transparent text-black hover:bg-black hover:text-white focus:ring-black"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {products.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
