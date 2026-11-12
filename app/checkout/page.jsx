"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { ChevronLeft, CreditCard, Truck, RefreshCw } from "lucide-react";

export default function CheckoutPage() {
  const { items, subtotal, itemCount } = useCart();
  const [formData, setFormData] = useState({
    customerName: "",
    email: "",
    phone: "",
    address: "",
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [serverError, setServerError] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(null);

  const inputClass = (errorKey) => {
    return `block w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition-colors ${
      errors[errorKey] ? "border-red-500 focus:ring-red-500 focus:border-red-500" : ""
    }`;
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.customerName.trim()) newErrors.customerName = "Full name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    if (!formData.address.trim()) newErrors.address = "Delivery address is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setIsLoading(true);
    setServerError("");

    try {
      const orderItems = items.map((item) => ({
        product: item._id,
        name: item.name,
        image: item.image,
        price: item.price,
        quantity: item.quantity,
      }));

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: formData.customerName.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          address: formData.address.trim(),
          items: orderItems,
          totalAmount: subtotal,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setServerError(data.error || "Failed to place order");
        setIsLoading(false);
        return;
      }

      setOrderPlaced(data.order);
      setIsLoading(false);
    } catch (err) {
      setServerError("Something went wrong. Please try again.");
      setIsLoading(false);
    }
  };

  if (orderPlaced) {
    return (
      <div className="flex flex-col">
        <section className="bg-white border-b border-gray-100">
          <div className="px-4 py-8 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <Link href="/" className="text-sm text-gray-500 hover:text-black transition-colors">
                ← Back to Home
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-gray-50">
          <div className="px-4 py-16 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="flex h-20 w-24 items-center justify-center rounded-full bg-green-50 mb-6">
                  <Truck className="h-10 w-10 text-green-600" />
                </div>
                <h2 className="text-3xl font-bold text-black mb-4">
                  Order Placed!
                </h2>
                <p className="text-gray-500 mb-8 max-w-md">
                  Thank you for your order,{" "}
                  <strong>{orderPlaced.customerName}</strong>. Your order{" "}
                  <strong>#{orderPlaced.orderNumber}</strong> has been
                  confirmed.
                </p>
                <div className="rounded-xl border border-gray-100 bg-white p-8 mb-8">
                  <h3 className="text-lg font-bold text-black mb-4">
                    Order Summary
                  </h3>
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Order Number</span>
                      <span className="font-medium text-black">
                        #{orderPlaced.orderNumber}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Status</span>
                      <span className="inline-flex items-center rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700 uppercase">
                        {orderPlaced.status}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Total</span>
                      <span className="font-bold text-black">
                        ${orderPlaced.totalAmount.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Items</span>
                      <span className="font-medium text-black">
                        {orderPlaced.items.length}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-500">
                    We will send a confirmation email to{" "}
                    <strong>{orderPlaced.email}</strong>.
                  </p>
                </div>
                <div className="flex gap-3">
                  <Link
                    href={`/order/${orderPlaced.orderNumber}`}
                    className="inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 border border-black bg-transparent text-black hover:bg-black hover:text-white focus:ring-black"
                  >
                    View Order
                  </Link>
                  <Link
                    href="/"
                    className="inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 bg-black text-white hover:bg-[#1a1a1a] focus:ring-black"
                  >
                    Continue Shopping
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      <section className="bg-white border-b border-gray-100">
        <div className="px-4 py-8 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <Link
              href="/cart"
              className="flex items-center gap-2 text-sm text-gray-500 hover:text-black transition-colors mb-6"
            >
              <ChevronLeft size={16} /> Back to Cart
            </Link>
            <h1 className="text-3xl font-bold tracking-tight">Checkout</h1>
            <p className="text-gray-500">Complete your purchase</p>
          </div>
        </div>
      </section>

      <section className="bg-gray-50">
        <div className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <form onSubmit={handleSubmit} className="grid lg:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                  <h2 className="text-lg font-bold text-black mb-6">
                    Customer Details
                  </h2>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        placeholder="John Doe"
                        value={formData.customerName}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            customerName: e.target.value,
                          })
                        }
                        className={inputClass("customerName")}
                      />
                      {errors.customerName && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.customerName}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-black mb-2">
                          Email Address
                        </label>
                        <input
                          type="email"
                          placeholder="john@example.com"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          className={inputClass("email")}
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs text-red-600">
                            {errors.email}
                          </p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-black mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          placeholder="+1 (555) 000-0000"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          className={inputClass("phone")}
                        />
                        {errors.phone && (
                          <p className="mt-1 text-xs text-red-600">
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-black mb-2">
                        Delivery Address
                      </label>
                      <textarea
                        placeholder="123 Main Street, Apt 4B, New York, NY 10001"
                        value={formData.address}
                        onChange={(e) =>
                          setFormData({ ...formData, address: e.target.value })
                        }
                        rows={3}
                        className={inputClass("address")}
                      />
                      {errors.address && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.address}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6 lg:col-span-1">
                <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm sticky top-8">
                  <h2 className="text-lg font-bold text-black mb-6">
                    Order Summary
                  </h2>

                  <div className="space-y-4 mb-6">
                    {items.map((item) => (
                      <div
                        key={item._id}
                        className="flex items-center gap-3 pb-3 border-b border-gray-50 last:border-b-0 last:pb-0"
                      >
                        <div className="relative h-12 w-12 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-black truncate">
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

                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Subtotal</span>
                      <span className="font-medium text-black">
                        ${subtotal.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Shipping</span>
                      <span className="font-medium text-green-700">Free</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold text-black pt-3 border-t border-gray-100">
                      <span>Total</span>
                      <span>${subtotal.toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4 mb-6">
                    <div className="flex items-start gap-3">
                      <CreditCard className="mt-1 size-4 text-blue-600 flex-shrink-0" />
                      <div>
                        <h3 className="text-sm font-bold text-black">
                          Secure Checkout
                        </h3>
                        <p className="text-xs text-blue-600">
                          Your payment information is processed securely.
                        </p>
                      </div>
                    </div>
                  </div>

                  {serverError && (
                    <div className="rounded-lg bg-red-50 p-4 mb-6">
                      <p className="text-sm text-red-600">{serverError}</p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-lg px-6 py-4 text-base font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 bg-black text-white hover:bg-[#1a1a1a] focus:ring-black disabled:opacity-50 disabled:pointer-events-none"
                  >
                    {isLoading ? (
                      <>
                        <RefreshCw className="size-5 mr-2 animate-spin" />
                        Placing Order...
                      </>
                    ) : (
                      `Place Order - $${subtotal.toLocaleString()}`
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
