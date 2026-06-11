"use client";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useCart();

  const total = cartItems.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  return (
    <ProtectedRoute>
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">
        Cart
      </h1>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 border p-4 rounded-lg"
              >
                <div className="relative h-20 w-20">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover rounded"
                  />
                </div>

                <div className="flex-1">
                  <h2 className="font-semibold">
                    {item.name}
                  </h2>

                  <p>₹{item.price}</p>

                  <div className="flex gap-2 mt-2">
                    <Button
                      size="sm"
                      onClick={() =>
                        decreaseQuantity(item.id)
                      }
                    >
                      -
                    </Button>

                    <span>
                      {item.quantity}
                    </span>

                    <Button
                      size="sm"
                      onClick={() =>
                        increaseQuantity(item.id)
                      }
                    >
                      +
                    </Button>
                  </div>
                </div>

                <Button
                  variant="destructive"
                  onClick={() =>
                    removeFromCart(item.id)
                  }
                >
                  Remove
                </Button>
              </div>
            ))}
          </div>

          <div className="mt-6 border-t pt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-xl font-bold">
              Total: ₹{total}
            </h2>
            <a
              href="/checkout"
              className="inline-flex items-center justify-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
            >
              Proceed to Checkout
            </a>
          </div>
        </>
      )}
    </div>
    </ProtectedRoute>
  );
}