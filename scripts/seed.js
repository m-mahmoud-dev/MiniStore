/**
 * Seed script to populate MongoDB with sample products.
 *
 * Usage:
 *   1. Copy .env.example to .env.local and set MONGODB_URI
 *   2. Run: npm run seed
 */

import dotenv from "dotenv";
import mongoose from "mongoose";
import Product from "../models/Product.js";

dotenv.config({ path: ".env.local" });

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error("❌ MONGODB_URI not set in .env.local");
  process.exit(1);
}

const sampleProducts = [
  {
    name: "Organic Cotton T-Shirt",
    description:
      "A soft, breathable everyday t-shirt made from 100% organic cotton. Pre-shrunk, tagless, and built for comfort.",
    price: 28.0,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
    category: "Apparel",
    stock: 42,
    featured: true,
  },
  {
    name: "Slim Denim Jeans",
    description:
      "Classic slim-fit denim with a clean wash and just the right amount of stretch. Durable stitching throughout.",
    price: 68.0,
    image: "https://images.unsplash.com/photo-1542273917363-3b18246d43bb?w=800&q=80",
    category: "Apparel",
    stock: 24,
    featured: false,
  },
  {
    name: "Merino Wool Sweater",
    description:
      "Lightweight merino wool sweater with a refined ribbed knit. Naturally temperature-regulating and odor-resistant.",
    price: 88.0,
    image: "https://images.unsplash.com/photo-1576871337632-b9aef4c91ab9?w=800&q=80",
    category: "Apparel",
    stock: 18,
    featured: false,
  },
  {
    name: "Leather Weekend Bag",
    description:
      "Handcrafted full-grain leather weekender bag with brass hardware and a detachable shoulder strap.",
    price: 145.0,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80",
    category: "Accessories",
    stock: 12,
    featured: true,
  },
  {
    name: "Canvas Tote Bag",
    description:
      "Sturdy canvas tote with reinforced handles. Perfect for groceries, books, or a day at the market.",
    price: 22.0,
    image: "https://images.unsplash.com/photo-1550267665-263925c959c5?w=800&q=80",
    category: "Accessories",
    stock: 56,
    featured: false,
  },
  {
    name: "Stainless Steel Water Bottle",
    description:
      "Insulated stainless steel bottle that keeps drinks cold for 24 hours or hot for 12. Leak-proof and BPA-free.",
    price: 32.0,
    image: "https://images.unsplash.com/photo-1602123283271-2357a96518ac?w=800&q=80",
    category: "Accessories",
    stock: 31,
    featured: false,
  },
  {
    name: "Ceramic Coffee Mug",
    description:
      "Hand-thrown ceramic mug with a matte glaze. Microwave and dishwasher safe. Holds 12 oz.",
    price: 16.0,
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&q=80",
    category: "Home",
    stock: 40,
    featured: false,
  },
  {
    name: "Essential Oil Diffuser",
    description:
      "Ultrasonic aromatherapy diffuser with adjustable mist settings and a soft ambient glow.",
    price: 42.0,
    image: "https://images.unsplash.com/photo-1605042545230-797a8970c1d1?w=800&q=80",
    category: "Home",
    stock: 15,
    featured: false,
  },
  {
    name: "Linen Bed Sheet Set",
    description:
      "Stone-washed linen sheet set in a neutral tone. Breathable, softens with every wash, and includes two pillowcases.",
    price: 78.0,
    image: "https://images.unsplash.com/photo-1615816513267-9ae67e2b31e1?w=800&q=80",
    category: "Home",
    stock: 9,
    featured: true,
  },
  {
    name: "Wireless Earbuds",
    description:
      "True wireless earbuds with active noise cancellation, touch controls, and 6 hours of playtime per charge.",
    price: 89.0,
    image: "https://images.unsplash.com/photo-1572569511254-d8f925fe2fbb?w=800&q=80",
    category: "Electronics",
    stock: 23,
    featured: true,
  },
  {
    name: "Wooden Desk Organizer",
    description:
      "Minimalist wooden desk organizer with slots for pens, notes, and your phone. Keeps your workspace tidy.",
    price: 26.0,
    image: "https://images.unsplash.com/photo-1586423350281-0e6ad21f1e5d?w=800&q=80",
    category: "Electronics",
    stock: 19,
    featured: false,
  },
  {
    name: "Running Sneakers",
    description:
      "Lightweight running sneakers with responsive cushioning and a breathable mesh upper.",
    price: 72.0,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",
    category: "Apparel",
    stock: 27,
    featured: false,
  },
];

async function main() {
  await mongoose.connect(MONGODB_URI, { bufferCommands: false });

  // Clear existing products
  await Product.deleteMany({});
  console.log("🗑️  Cleared existing products");

  // Insert sample products
  await Product.insertMany(sampleProducts, { ordered: false });
  console.log(`✅ Seeded ${sampleProducts.length} products`);

  // Print summary
  const categories = [...new Set(sampleProducts.map((p) => p.category))];
  console.log(`📦 Categories: ${categories.join(", ")}`);
  console.log(
    `⭐ Featured: ${sampleProducts.filter((p) => p.featured).length}`
  );

  await mongoose.disconnect();
  console.log("🔌 Disconnected from MongoDB");
}

main().catch((err) => {
  console.error("❌ Seed failed:", err);
  process.exit(1);
});
