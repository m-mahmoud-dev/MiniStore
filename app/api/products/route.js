import dbConnect from "@/lib/db";
import { rejectNonAdmin } from "@/lib/adminAuth";
import Product from "@/models/Product";

export async function GET(request) {
  try {
    await dbConnect();

    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search") || "";
    const category = searchParams.get("category") || "";
    const sort = searchParams.get("sort") || "";
    const featured = searchParams.get("featured") || "";

    const filter = {};

    if (search) {
      filter.name = { $regex: search, $options: "i" };
    }

    if (category) {
      filter.category = category;
    }

    if (featured === "true") {
      filter.featured = true;
    }

    let sortOption = {};
    if (sort === "price_asc") {
      sortOption = { price: 1 };
    } else if (sort === "price_desc") {
      sortOption = { price: -1 };
    } else {
      sortOption = { createdAt: -1 };
    }

    const products = await Product.find(filter).sort(sortOption).lean();

    return Response.json({ products });
  } catch (error) {
    console.error("Error fetching products:", error);
    return Response.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  const rejected = await rejectNonAdmin();
  if (rejected) return rejected;

  try {
    await dbConnect();
    const body = await request.json();

    const product = await Product.create(body);

    return Response.json({ product }, { status: 201 });
  } catch (error) {
    console.error("Error creating product:", error);

    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((err) => err.message);
      return Response.json({ error: messages.join(", ") }, { status: 400 });
    }

    return Response.json(
      { error: "Failed to create product" },
      { status: 500 }
    );
  }
}
