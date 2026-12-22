import dbConnect from "@/lib/db";
import { rejectNonAdmin } from "@/lib/adminAuth";
import Order from "@/models/Order";

export async function PUT(request, { params }) {
  const rejected = await rejectNonAdmin();
  if (rejected) return rejected;

  try {
    await dbConnect();

    const { id } = await params;
    const body = await request.json();
    const { status } = body;

    const validStatuses = ["Pending", "Processing", "Delivered", "Cancelled"];
    if (!status || !validStatuses.includes(status)) {
      return Response.json(
        { error: "Invalid status" },
        { status: 400 }
      );
    }

    const order = await Order.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    ).lean();

    if (!order) {
      return Response.json({ error: "Order not found" }, { status: 404 });
    }

    return Response.json({ order });
  } catch (error) {
    console.error("Error updating order:", error);
    return Response.json(
      { error: "Failed to update order" },
      { status: 500 }
    );
  }
}

export async function GET(request, { params }) {
  const rejected = await rejectNonAdmin();
  if (rejected) return rejected;

  try {
    await dbConnect();

    const { id } = await params;

    const order = await Order.findById(id).lean();

    if (!order) {
      return Response.json({ error: "Order not found" }, { status: 404 });
    }

    return Response.json({ order });
  } catch (error) {
    console.error("Error fetching order:", error);
    return Response.json(
      { error: "Failed to fetch order" },
      { status: 500 }
    );
  }
}
