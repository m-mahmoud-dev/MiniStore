"use client";

import { createContext, useContext, useState, useCallback } from "react";

const CART_STORAGE_KEY = "ministore_cart";

export const CartContext = createContext(null);

function loadCart() {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Failed to load cart from localStorage", error);
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => loadCart());

  const saveCart = useCallback((nextItems) => {
    setItems(nextItems);
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(nextItems));
    } catch (error) {
      console.error("Failed to save cart to localStorage", error);
    }
  }, []);

  const addItem = useCallback((product) => {
    saveCart((current) => {
      const existing = current.find((item) => item._id === product._id);
      if (existing) {
        return current.map((item) =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...current, { ...product, quantity: 1 }];
    });
  }, [saveCart]);

  const removeItem = useCallback((productId) => {
    saveCart((current) => current.filter((item) => item._id !== productId));
  }, [saveCart]);

  const updateQuantity = useCallback((productId, quantity) => {
    if (quantity < 1) {
      removeItem(productId);
      return;
    }
    saveCart((current) =>
      current.map((item) =>
        item._id === productId ? { ...item, quantity } : item
      )
    );
  }, [saveCart, removeItem]);

  const clearCart = useCallback(() => {
    saveCart([]);
  }, [saveCart]);

  const itemCount = items.reduce((total, item) => total + item.quantity, 0);
  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const value = {
    items,
    itemCount,
    subtotal,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
  };

  return (
    <CartContext.Provider value={value}>{children}</CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
