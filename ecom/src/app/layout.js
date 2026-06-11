import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from "@/context/AuthContext";
import { OrderProvider } from "@/context/OrderContext";

import "./globals.css";
import Navbar from "@/components/Layout/Navbar";

export const metadata = {
  title: "Ecom Store",
  description: "Ecommerce Website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <OrderProvider>
            <CartProvider>
              <Navbar />
              <main>{children}</main>
            </CartProvider>
          </OrderProvider>
        </AuthProvider>
      </body>
    </html>
  );
}