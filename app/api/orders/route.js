import dbConnect from "@/lib/db";
import Order from "@/models/Order";
import Product from "@/models/Product";

function generateOrderNumber() {
  const prefix = "MS";
  const random = Math.floor(100000 + Math.random() * 900000);
  const timestamp = Date.now().toString().slice(-6);
  return `${prefix}-${timestamp}-${random}`;
}

export async function POST(request) {
  try {
    await dbConnect();
    const body = await request.json();

    const {
      customerName,
      email,
      phone,
      address,
      items,
      totalAmount,
    } = body;

    if (!customerName || !email || !phone || !address || !items || items.length === 0) {
      return Response.json(
        { error: "All order fields are required" },
        { status: 400 }
      );
    }

    // Verify stock availability for each item
    for (const item of items) {
      const product = await Product.findById(item.product);
      if (!product) {
        return Response.json(
          { error: `Product ${item.name} not found` },
          { status: 400 }
        );
      }
      if (product.stock < item.quantity) {
        return Response.json(
          { error: `Not enough stock for ${item.name}` },
          { status: 400 }
        );
      }
    }

    // Decrement stock
    for (const item of items) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: -item.quantity },
      });
    }

    const orderNumber = generateOrderNumber();

    const order = await Order.create({
      orderNumber,
      customerName,
      email,
      phone,
      address,
      items,
      totalAmount,
      status: "Pending",
    });

    return Response.json({ order }, { status: 201 });
  } catch (error) {
    console.error("Error creating order:", error);
    return Response.json(
      { error: "Failed to place order" },
      { status: 500 }
    );
  }
}

export async function GET(request) {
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
