"use client";

import * as React from "react";

type CartContextValue = {
  cartCount: number;
  bump: number;
  addToCart: () => void;
};

const CartContext = React.createContext<CartContextValue | undefined>(
  undefined,
);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartCount, setCartCount] = React.useState(0);
  const [bump, setBump] = React.useState(0);

  const addToCart = React.useCallback(() => {
    setCartCount((c) => c + 1);
    setBump((b) => b + 1);
  }, []);

  const value = React.useMemo(
    () => ({
      cartCount,
      bump,
      addToCart,
    }),
    [cartCount, bump, addToCart],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = React.useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}

