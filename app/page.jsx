import Link from "next/link";
import Image from "next/image";
import dbConnect from "@/lib/db";
import Product from "@/models/Product";
import { serialize } from "@/lib/serialize";
import { SectionHeader } from "@/components/SectionHeader";
import { ProductCard } from "@/components/ProductCard";
import { ArrowRight } from "lucide-react";

// Stock and prices change, so read them on each request instead of at build time.
export const dynamic = "force-dynamic";

async function getFeaturedProducts() {
  try {
    await dbConnect();
    return serialize(await Product.find({ featured: true })
      .sort({ createdAt: -1 })
      .limit(4)
      .lean());
  } catch (error) {
    console.error("Failed to load featured products", error);
    return [];
  }
}

async function getLatestProducts() {
  try {
    await dbConnect();
    return serialize(
      await Product.find().sort({ createdAt: -1 }).limit(8).lean()
    );
  } catch (error) {
    console.error("Failed to load latest products", error);
    return [];
  }
}

async function getCategories() {
  try {
    await dbConnect();
    const products = await Product.find().select("category").lean();
    const categories = [...new Set(products.map((p) => p.category))];
    return categories;
  } catch (error) {
    console.error("Failed to load categories", error);
    return [];
  }
}

export default async function Home() {
  const [featuredProducts, latestProducts, categories] = await Promise.all([
    getFeaturedProducts(),
    getLatestProducts(),
    getCategories(),
  ]);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gray-50 overflow-hidden">
        <div className="px-4 py-16 sm:px-6 lg:px-8 relative">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-4xl lg:text-6xl font-bold tracking-tight leading-tight mb-6">
                  Quality you can<br />
                  trust, delivered.
                </h1>
                <p className="text-lg text-gray-500 mb-8 max-w-lg leading-relaxed">
                  Discover our curated collection of premium everyday
                  essentials. Thoughtfully designed, honestly priced, and made
                  to last.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/products"
                    className="inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 bg-black text-white hover:bg-[#1a1a1a] focus:ring-black"
                  >
                    Shop Now <ArrowRight size={20} />
                  </Link>
                  <a
                    href="#categories"
                    className="inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 border border-black bg-transparent text-black hover:bg-black hover:text-white focus:ring-black"
                  >
                    Browse Categories
                  </a>
                </div>
              </div>

              <div className="relative">
                <Image
                  src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80"
                  alt="Curated products display"
                  className="w-full h-auto rounded-2xl shadow-xl"
                  width={800}
                  height={800}
                  priority
                />
                <div className="absolute -bottom-6 left-6 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 animate-bounce">
                  <div className="text-2xl font-bold text-black">4.9★</div>
                  <div className="text-sm text-gray-500">
                    Based on 1,200+ reviews
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Promotional banner */}
          <div className="max-w-7xl mx-auto mt-16">
            <div className="grid md:grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <Link
                  key={i}
                  href="/products"
                  className="group relative h-48 rounded-2xl overflow-hidden bg-gray-100"
                >
                  <Image
                    src={`https://images.unsplash.com/photo-${1590000000000 + i * 1000000}?w=600&q=80`}
                    alt={`Promo ${i}`}
                    className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                    width={600}
                    height={600}
                  />
                  <div className="absolute inset-0 bg-black/[0.4] flex flex-col items-center justify-center text-white p-6">
                    <span className="text-xs font-bold text-white/80 uppercase tracking-widest mb-2">
                      Limited Offer
                    </span>
                    <h3 className="text-lg font-bold group-hover:underline">
                      Shop Collection {i}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section id="featured" className="bg-white">
        <div className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row justify-between items-end gap-6 mb-10">
              <div>
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  Featured Picks
                </h2>
                <p className="mt-2 text-lg text-gray-500">
                  Our most loved products this season
                </p>
              </div>
              <Link
                href="/products?featured=true"
                className="text-sm font-semibold text-black hover:underline underline-offset-4 transition-colors"
              >
                View all featured →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="bg-gray-50">
        <div className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row justify-between items-end gap-6 mb-10">
              <div>
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  Shop by Category
                </h2>
                <p className="mt-2 text-lg text-gray-500">
                  Find exactly what you are looking for
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {categories.map((category) => (
                <a
                  key={category}
                  href={`/products?category=${encodeURIComponent(category)}`}
                  className="flex items-center justify-center h-32 rounded-2xl border border-gray-100 bg-white text-center p-4 text-black hover:bg-black hover:text-white transition-colors"
                >
                  <span className="text-lg font-semibold">{category}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Latest Products */}
      <section className="bg-white">
        <div className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row justify-between items-end gap-6 mb-10">
              <div>
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  New Arrivals
                </h2>
                <p className="mt-2 text-lg text-gray-500">
                  Freshly added to our store
                </p>
              </div>
              <Link
                href="/products"
                className="text-sm font-semibold text-black hover:underline underline-offset-4 transition-colors"
              >
                View all products →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {latestProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
