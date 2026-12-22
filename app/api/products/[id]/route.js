import dbConnect from "@/lib/db";
import { rejectNonAdmin } from "@/lib/adminAuth";
import Product from "@/models/Product";

export async function GET(request, { params }) {
  try {
    await dbConnect();

    const { id } = await params;

    const product = await Product.findById(id).lean();

    if (!product) {
      return Response.json({ error: "Product not found" }, { status: 404 });
    }

    return Response.json({ product });
  } catch (error) {
    console.error("Error fetching product:", error);
    return Response.json(
      { error: "Failed to fetch product" },
      { status: 500 }
    );
  }
}

export async function PUT(request, { params }) {
  const rejected = await rejectNonAdmin();
  if (rejected) return rejected;

  try {
    await dbConnect();

    const { id } = await params;
    const body = await request.json();

    const product = await Product.findByIdAndUpdate(id, body, {
      new: true,
      runValidators: true,
    }).lean();

    if (!product) {
      return Response.json({ error: "Product not found" }, { status: 404 });
    }

    return Response.json({ product });
  } catch (error) {
    console.error("Error updating product:", error);

    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((err) => err.message);
      return Response.json({ error: messages.join(", ") }, { status: 400 });
    }

    return Response.json(
      { error: "Failed to update product" },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  const rejected = await rejectNonAdmin();
  if (rejected) return rejected;

  try {
    await dbConnect();

    const { id } = await params;

    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      return Response.json({ error: "Product not found" }, { status: 404 });
    }

    return Response.json({ message: "Product deleted successfully" });
  } catch (error) {
    console.error("Error deleting product:", error);
    return Response.json(
      { error: "Failed to delete product" },
      { status: 500 }
    );
  }
}
