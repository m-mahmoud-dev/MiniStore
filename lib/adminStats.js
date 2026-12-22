import dbConnect from "@/lib/db";
import Product from "@/models/Product";
import Order from "@/models/Order";

export async function getAdminStats() {
  await dbConnect();

  const [totalProducts, totalOrders, revenue, recentOrders] = await Promise.all([
    Product.countDocuments(),
    Order.countDocuments(),
    Order.aggregate([
      { $match: { status: { $ne: "Cancelled" } } },
      { $group: { _id: null, total: { $sum: "$totalAmount" } } },
    ]),
    Order.find().sort({ createdAt: -1 }).limit(5).lean(),
  ]);

  return {
    totalProducts,
    totalOrders,
    totalRevenue: revenue[0]?.total ?? 0,
    recentOrders,
  };
}
