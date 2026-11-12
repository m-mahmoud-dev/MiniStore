import Link from "next/link";
import dbConnect from "@/lib/db";
import Order from "@/models/Order";
import { Truck, Clock, ChevronLeft } from "lucide-react";

export default async function OrderPage({ params }) {
  const { orderNumber } = await params;

  let order;
  try {
    await dbConnect();
    order = await Order.findOne({ orderNumber }).lean();
  } catch (error) {
    console.error("Failed to load order", error);
    order = null;
  }

  if (!order) {
    return (
      <div className="px-4 py-20 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 border border-black bg-transparent text-black hover:bg-black hover:text-white focus:ring-black mb-6"
        >
          <ChevronLeft size={18} /> Back to Home
        </Link>
        <h1 className="text-2xl font-bold text-black mb-2">Order not found</h1>
        <p className="text-gray-500">
          We could not find an order with that number.
        </p>
      </div>
    );
  }

  const statusColors = {
    Pending: "bg-amber-100 text-amber-700",
    Processing: "bg-blue-100 text-blue-700",
    Delivered: "bg-green-100 text-green-700",
    Cancelled: "bg-red-100 text-red-700",
  };

  return (
    <div className="flex flex-col">
      <section className="bg-white border-b border-gray-100">
        <div className="px-4 py-8 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
              <Link href="/" className="hover:text-black transition-colors">
                <ChevronLeft size={16} className="mr-2" /> Home
              </Link>
              <span>/</span>
              <span className="text-black">Order #{orderNumber}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50">
        <div className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Order Status */}
              <div className="lg:col-span-1">
                <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                  <h2 className="text-lg font-bold text-black mb-6">
                    Order Status
                  </h2>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-50">
                      <Truck className="size-5 text-green-600" />
                    </div>
                    <span className={`font-semibold text-black ${statusColors[order.status]}`}>
                      {order.status}
                    </span>
                  </div>
                  <div className="space-y-4 text-sm text-gray-600">
                    <div className="flex items-center gap-3">
                      <Clock className="size-4 text-gray-400" />
                      <span>
                        Placed:{" "}
                        {new Date(order.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-medium text-black">Total:</span>
                      <span className="ml-auto font-bold text-black">
                        ${order.totalAmount.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-medium text-black">Items:</span>
                      <span className="ml-auto text-black">
                        {order.items.length}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Customer Info */}
              <div className="lg:col-span-1">
                <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                  <h2 className="text-lg font-bold text-black mb-6">
                    Shipping Address
                  </h2>
                  <p className="text-sm text-gray-600 mb-2">
                    {order.customerName}
                  </p>
                  <p className="text-sm text-gray-600 mb-2">{order.email}</p>
                  <p className="text-sm text-gray-600 mb-2">{order.phone}</p>
                  <p className="text-sm text-gray-600">{order.address}</p>
                </div>
              </div>

              {/* Order Items */}
              <div className="lg:col-span-2">
                <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                  <h2 className="text-lg font-bold text-black mb-6">
                    Order Items
                  </h2>
                  <div className="space-y-4">
                    {order.items.map((item) => (
                      <div
                        key={item._id}
                        className="flex items-center gap-4 pb-4 border-b border-gray-50 last:border-b-0 last:pb-0"
                      >
                        <div className="relative h-16 w-16 flex-shrink-0 rounded-xl overflow-hidden bg-gray-100">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-black">
                            {item.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            Qty {item.quantity} ×
                            ${item.price.toLocaleString()}
                          </p>
                        </div>
                        <span className="text-sm font-medium text-black">
                          ${(item.price * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 pt-4 border-t border-gray-100 flex justify-between items-baseline">
                    <span className="text-lg font-bold text-black">
                      Order Total
                    </span>
                    <span className="text-2xl font-bold text-black">
                      ${order.totalAmount.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
