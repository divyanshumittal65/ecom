"use client";

import { useOrder } from "@/context/OrderContext";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
export default function OrdersPage() {
  const { orders } = useOrder();

  if (orders.length === 0) {
    return (
      <div className="max-w-7xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Order History</h1>
        <p>No orders found.</p>
      </div>
    );
  }

  return (
  <ProtectedRoute>

    <div className="max-w-7xl mx-auto p-6 space-y-8">
      <h1 className="text-3xl font-bold">Order History</h1>
      {orders.map((order) => (
        <div
        key={order.id}
        className="rounded-lg border p-6 shadow-sm"
        >
          <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-gray-500">Order Number</p>
              <p className="font-semibold">{order.id}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Order Date</p>
              <p className="font-semibold">{order.date}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Customer</p>
              <p className="font-semibold">{order.customer.name}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Address</p>
              <p className="font-semibold">{order.customer.address}, {order.customer.city}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="text-sm font-medium text-gray-700">
              Products:
            </div>
            {order.items.map((item) => (
              <div
              key={item.id}
              className="rounded-lg border bg-slate-50 p-4"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <span>{item.name}</span>
                  <span>Qty: {item.quantity}</span>
                  <span>Price: ₹{item.price}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 border-t pt-4">
            <p className="text-lg font-semibold">
              Order Total: ₹{order.total}
            </p>
          </div>
        </div>
      ))}
    </div>
  </ProtectedRoute>
  );
}
