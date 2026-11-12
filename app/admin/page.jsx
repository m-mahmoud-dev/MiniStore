export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const res = await fetch("/api/admin/stats", { cache: "no-store" });
  const data = await res.json();

  const { totalProducts, totalOrders, totalRevenue, recentOrders } = data;

  const statCards = [
    {
      title: "Total Products",
      value: totalProducts,
      icon: "box",
      color: "text-black",
    },
    {
      title: "Total Orders",
      value: totalOrders,
      icon: "shopping-cart",
      color: "text-black",
    },
    {
      title: "Total Revenue",
      value: `$${totalRevenue.toLocaleString()}`,
      icon: "dollar-sign",
      color: "text-black",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-black mb-2">
          Dashboard
        </h1>
        <p className="text-gray-500">Overview of your store</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        {statCards.map((stat) => (
          <div
            key={stat.title}
            className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm"
          >
            <p className="text-sm font-medium text-gray-500">{stat.title}</p>
            <p className="mt-1 text-2xl font-bold text-black">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="rounded-xl border border-gray-100 bg-white shadow-sm">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-bold text-black">Recent Orders</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="pb-4 font-medium text-gray-500">Order #</th>
                <th className="pb-4 font-medium text-gray-500">Customer</th>
                <th className="pb-4 font-medium text-gray-500">Total</th>
                <th className="pb-4 font-medium text-gray-500">Status</th>
                <th className="pb-4 font-medium text-gray-500">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {(recentOrders || []).map((order) => (
                <tr key={order._id} className="hover:bg-gray-50 transition-colors">
                  <td className="pb-4 font-medium text-black">
                    #{order.orderNumber}
                  </td>
                  <td className="pb-4 text-gray-600">{order.customerName}</td>
                  <td className="pb-4 font-medium text-black">
                    ${order.totalAmount.toLocaleString()}
                  </td>
                  <td className="pb-4">
                    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
                      order.status === "Pending"
                        ? "bg-amber-100 text-amber-700"
                        : order.status === "Processing"
                          ? "bg-blue-100 text-blue-700"
                          : order.status === "Delivered"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="pb-4 text-gray-500">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
              {(recentOrders && recentOrders.length === 0) && (
                <tr>
                  <td colSpan="5" className="pb-8 text-center text-gray-500">
                    No recent orders.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
