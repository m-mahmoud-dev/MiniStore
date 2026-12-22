import mongoose from "mongoose";
import dbConnect from "@/lib/db";
import { rejectNonAdmin } from "@/lib/adminAuth";
import Order from "@/models/Order";
import Product from "@/models/Product";

function generateOrderNumber() {
  const prefix = "MS";
  const random = Math.floor(100000 + Math.random() * 900000);
  const timestamp = Date.now().toString().slice(-6);
  return `${prefix}-${timestamp}-${random}`;
}

/** Puts reserved stock back when an order can't be completed. */
async function releaseStock(lines) {
  for (const line of lines) {
    await Product.findByIdAndUpdate(line.product, {
      $inc: { stock: line.quantity },
    });
  }
}

export async function POST(request) {
  const reserved = [];

  try {
    await dbConnect();
    const { customerName, email, phone, address, items } = await request.json();

    if (!customerName || !email || !phone || !address || !Array.isArray(items) || items.length === 0) {
      return Response.json(
        { error: "All order fields are required" },
        { status: 400 }
      );
    }

    const validItems = items.every(
      (item) =>
        mongoose.isValidObjectId(item?.product) &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0
    );
    if (!validItems) {
      return Response.json({ error: "Invalid order items" }, { status: 400 });
    }

    // Names and prices come from the database, never from the browser.
    // The stock check is part of the update, so two customers can't both
    // buy the last item.
    for (const item of items) {
      const product = await Product.findOneAndUpdate(
        { _id: item.product, stock: { $gte: item.quantity } },
        { $inc: { stock: -item.quantity } }
      ).lean();

      if (!product) {
        const existing = await Product.findById(item.product).lean();
        await releaseStock(reserved);
        reserved.length = 0;
        return Response.json(
          {
            error: existing
              ? `Not enough stock for ${existing.name}`
              : "A product in your cart is no longer available",
          },
          { status: 400 }
        );
      }

      reserved.push({
        product: product._id,
        name: product.name,
        image: product.image,
        price: product.price,
        quantity: item.quantity,
      });
    }

    const total = reserved.reduce((sum, line) => sum + line.price * line.quantity, 0);

    const order = await Order.create({
      orderNumber: generateOrderNumber(),
      customerName,
      email,
      phone,
      address,
      items: reserved,
      totalAmount: Math.round(total * 100) / 100,
      status: "Pending",
    });

    return Response.json({ order }, { status: 201 });
  } catch (error) {
    console.error("Error creating order:", error);
    await releaseStock(reserved).catch((releaseError) =>
      console.error("Error releasing stock:", releaseError)
    );
    return Response.json(
      { error: "Failed to place order" },
      { status: 500 }
    );
  }
}

export async function GET() {
  const rejected = await rejectNonAdmin();
  if (rejected) return rejected;

  try {
    await dbConnect();

    const orders = await Order.find()
      .sort({ createdAt: -1 })
      .lean();

    return Response.json({ orders });
  } catch (error) {
    console.error("Error fetching orders:", error);
    return Response.json(
      { error: "Failed to fetch orders" },
      { status: 500 }
    );
  }
}
