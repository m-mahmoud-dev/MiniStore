import Link from "next/link";
import Image from "next/image";
import dbConnect from "@/lib/db";
import Product from "@/models/Product";
import { serialize } from "@/lib/serialize";
import { ChevronLeft, Mail, Phone, MapPin, Clock } from "lucide-react";
import { ProductPurchaseControls } from "@/components/ProductPurchaseControls";
import { ProductCard } from "@/components/ProductCard";

async function getProduct(id) {
  try {
    await dbConnect();
    return serialize(await Product.findById(id).lean());
  } catch (error) {
    console.error("Failed to load product", error);
    return null;
  }
}

async function getRelatedProducts(category, excludeId) {
  try {
    await dbConnect();
    return serialize(
      await Product.find({ category, _id: { $ne: excludeId } }).limit(4).lean()
    );
  } catch (error) {
    console.error("Failed to load related products", error);
    return [];
  }
}

export default async function ProductDetailsPage({ params }) {
  const { slug: id } = await params;

  let product;
  try {
    product = await getProduct(id);
  } catch (error) {
    product = null;
  }

  if (!product) {
    return (
      <div className="px-4 py-20 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <Link href="/products" className="inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 border border-black bg-transparent text-black hover:bg-black hover:text-white focus:ring-black mb-6">
          <ChevronLeft size={18} /> Back to shop
        </Link>
        <h1 className="text-2xl font-bold text-black mb-2">Product not found</h1>
        <p className="text-gray-500">
          The product you are looking for does not exist.
        </p>
      </div>
    );
  }

  const relatedProducts = await getRelatedProducts(product.category, product._id);
  const inStock = product.stock > 0;

  return (
    <div className="flex flex-col">
      <section className="bg-white border-b border-gray-100">
        <div className="px-4 py-8 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <nav className="flex flex-col sm:flex-row gap-2 mb-6">
              <Link href="/" className="text-sm text-gray-500 hover:text-black transition-colors">Home</Link>
              <span className="text-sm text-gray-300">/</span>
              <Link href="/products" className="text-sm text-gray-500 hover:text-black transition-colors">Shop</Link>
              <span className="text-sm text-gray-300">/</span>
              <span className="text-sm font-medium text-black">{product.name}</span>
            </nav>
          </div>
        </div>
      </section>

      <section className="bg-gray-50">
        <div className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              {/* Image Gallery */}
              <div className="space-y-4">
                <div className="relative h-[500px] rounded-2xl overflow-hidden bg-gray-100 shadow-sm">
                  <Image
                    src={product.image}
                    alt={product.name}
                    className="absolute inset-0 w-full h-full object-cover object-center"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority
                  />
                  {!inStock && (
                    <div className="absolute inset-0 bg-black/[0.4] flex items-center justify-center rounded-2xl">
                      <span className="text-2xl font-bold text-white">Sold Out</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Product Info */}
              <div className="space-y-6">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                    {product.category}
                  </span>
                  {product.featured && (
                    <span className="inline-flex items-center rounded-full bg-black text-white text-[10px] font-bold px-2 py-0.5 uppercase tracking-tighter">
                      Featured
                    </span>
                  )}
                </div>
                <h1 className="text-3xl font-bold tracking-tight text-black">
                  {product.name}
                </h1>
                <div className="flex items-baseline gap-3 mb-2">
                  <span className="text-2xl font-bold text-black">
                    ${product.price.toLocaleString()}
                  </span>
                  {inStock ? (
                    <span className="text-sm font-medium text-green-700 bg-green-50 px-2 py-1 rounded">
                      {product.stock} in stock
                    </span>
                  ) : (
                    <span className="text-sm font-medium text-red-600 bg-red-50 px-2 py-1 rounded">
                      Out of stock
                    </span>
                  )}
                </div>

                {!inStock ? (
                  <p className="text-sm text-red-600">
                    Sorry, this product is currently out of stock.
                  </p>
                ) : (
                  <ProductPurchaseControls product={product} />
                )}

                <div className="border-t border-gray-100 pt-6 space-y-4">
                  <h3 className="text-lg font-bold text-black">Description</h3>
                  <p className="text-gray-600 leading-relaxed">
                    {product.description}
                  </p>
                </div>

                <div className="border-t border-gray-100 pt-6 space-y-3">
                  <h3 className="text-lg font-bold text-black">Details</h3>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-start gap-3">
                      <Mail className="mt-1.5 size-4 flex-shrink-0 text-gray-400" />
                      <span>Questions? Email us at support@ministore.com</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <Phone className="mt-1.5 size-4 flex-shrink-0 text-gray-400" />
                      <span>Mon - Fri, 9am to 6pm EST</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-1.5 size-4 flex-shrink-0 text-gray-400" />
                      <span>123 Commerce Street, New York, NY 10001</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className="mt-1.5 size-4 flex-shrink-0 text-gray-400" />
                      <span>Processing: 1-2 business days</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="bg-white">
          <div className="px-4 py-16 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-bold tracking-tight">Related Products</h2>
                <Link
                  href={`/products?category=${encodeURIComponent(product.category)}`}
                  className="text-sm font-semibold text-black hover:underline transition-colors"
                >
                  View all {product.category} →
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((p) => (
                  <ProductCard key={p._id} product={p} />
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
