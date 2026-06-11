"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const router = useRouter();

  const handleAddToCart = () => {
    addToCart(product);
    router.push("/cart");
  };
  return (
    <Card>
      <CardContent className="p-4">
        <div className="relative h-48 mb-4">
  <Image
    src={product.image}
    alt={product.name}
    fill
    className="object-cover rounded-md"
  />
</div>

        <h2 className="text-lg font-semibold">
          {product.name}
        </h2>

        <p className="text-gray-600 mb-4">
          ₹{product.price}
        </p>

        <Button className="w-full" onClick={handleAddToCart}>
          Add to Cart
        </Button>
      </CardContent>
    </Card>
  );
}