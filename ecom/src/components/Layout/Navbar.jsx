"use client";
import { useAuth } from "@/context/AuthContext";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

import {
  FiHome,
  FiShoppingBag,
  FiShoppingCart,
  FiPackage,
  FiLogIn,
  FiSearch,
} from "react-icons/fi";

export default function Navbar() {
  const { cartItems } = useCart();
  const { user, logout } = useAuth();
  const cartCount = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <nav className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto h-16 px-6 flex items-center justify-between">

        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2"
        >
          <div className="h-9 w-9 rounded-lg bg-black text-white flex items-center justify-center font-bold">
            E
          </div>

          <span className="text-xl font-bold">
            EcomStore
          </span>
        </Link>

        {/* Search */}
        <div className="hidden md:flex relative">
          <FiSearch className="absolute left-3 top-3 text-gray-400" />

          <input
            type="text"
            placeholder="Search products..."
            className="
              w-72
              rounded-lg
              border
              pl-10
              pr-4
              py-2
              outline-none
              focus:ring-2
              focus:ring-black
            "
          />
        </div>

        {/* Navigation */}
        <div className="flex items-center gap-6 text-sm font-medium">

          <Link
            href="/"
            className="flex items-center gap-2 hover:text-blue-600 transition-colors"
          >
            <FiHome />
            Home
          </Link>

          <Link
            href="/products"
            className="flex items-center gap-2 hover:text-blue-600 transition-colors"
          >
            <FiShoppingBag />
            Products
          </Link>

          <Link
            href="/orders"
            className="flex items-center gap-2 hover:text-blue-600 transition-colors"
          >
            <FiPackage />
            Orders
          </Link>

          <Link
            href="/checkout"
            className="hover:text-blue-600 transition-colors"
          >
            Checkout
          </Link>

{user ? (
  <>
    <span className="font-medium">
      Hello, {user.name}
    </span>

    <button
      onClick={logout}
      className="
        rounded-lg
        bg-black
        px-3
        py-2
        text-white
        hover:bg-black-600
      "
    >
      Logout
    </button>
  </>
) : (
  <Link
    href="/login"
    className="flex items-center gap-2 hover:text-blue-600 transition-colors"
  >
    Login
  </Link>
)}

          <Link
            href="/cart"
            className="relative flex items-center gap-2 hover:text-blue-600 transition-colors"
          >
            <FiShoppingCart />
            Cart

            {cartCount > 0 && (
              <span
                className="
                  absolute
                  -top-2
                  -right-4
                  bg-black-500
                  text-xs
                  min-w-[20px]
                  h-5
                  px-1
                  flex
                  items-center
                  justify-center
                  rounded-full
                "
              >
                {cartCount}
              </span>
            )}
          </Link>

        </div>
      </div>
    </nav>
  );
}