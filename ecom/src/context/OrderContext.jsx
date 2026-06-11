"use client";

import { createContext, useContext, useEffect, useState } from "react";

const OrderContext = createContext();

function getInitialOrders() {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const storedOrders = window.localStorage.getItem("orders");
    return storedOrders ? JSON.parse(storedOrders) : [];
  } catch (error) {
    console.error("Failed to parse orders from localStorage:", error);
    return [];
  }
}

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState(getInitialOrders);

  useEffect(() => {
    window.localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);

  const placeOrder = (order) => {
    setOrders((prev) => [order, ...prev]);
  };

  return (
    <OrderContext.Provider value={{ orders, placeOrder }}>
      {children}
    </OrderContext.Provider>
  );
}

export function useOrder() {
  return useContext(OrderContext);
}
