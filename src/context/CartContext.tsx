import React, { createContext, useState, useEffect, ReactNode } from "react";
import { CartItem, MenuItem } from "../types";

export interface CartContextType {
  cart: CartItem[];
  addToCart: (item: MenuItem) => void;
  removeFromCart: (id: number) => void;
  updateQty: (id: number, qty: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
  showTrackToast: boolean;
  setShowTrackToast: (show: boolean) => void;
  triggerOrder: () => Promise<void>;
}

export const CartCtx = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem("gc_cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [showTrackToast, setShowTrackToast] = useState(false);

  useEffect(() => {
    localStorage.setItem("gc_cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (item: MenuItem) => {
    setCart((prev) => {
      const exists = prev.find((i) => i.id === item.id);
      if (exists) {
        return prev.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const removeFromCart = (id: number) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const updateQty = (id: number, qty: number) => {
    setCart((prev) =>
      qty < 1 ? prev.filter((i) => i.id !== id) : prev.map((i) => (i.id === id ? { ...i, qty } : i))
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartCount = cart.reduce((acc, item) => acc + item.qty, 0);
  const cartTotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  const triggerOrder = () => {
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        window.open("https://wa.me/message/OXKTOKYS2L7NC1", "_blank");
        setShowTrackToast(true);
        resolve();
      }, 1500);
    });
  };

  return (
    <CartCtx.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQty,
        clearCart,
        cartCount,
        cartTotal,
        showTrackToast,
        setShowTrackToast,
        triggerOrder
      }}
    >
      {children}
    </CartCtx.Provider>
  );
};

export const useCart = () => {
  const context = React.useContext(CartCtx);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
