"use client";

import { createContext, useContext, useEffect, useMemo, useReducer, useState } from "react";
import { toast } from "sonner";
import { calculateCartTotals } from "../utils/pricing";

const CartContext = createContext(null);
const STORAGE_KEY = "voltcare-cart";

function cartReducer(state, action) {
  switch (action.type) {
    case "HYDRATE":
      return Array.isArray(action.payload) ? action.payload : state;
    case "ADD_ITEM": {
      const existing = state.find((item) => item.id === action.payload.id);
      if (existing) {
        return state.map((item) =>
          item.id === action.payload.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...state, { ...action.payload, quantity: 1 }];
    }
    case "REMOVE_ITEM":
      return state.filter((item) => item.id !== action.payload);
    case "INCREASE":
      return state.map((item) =>
        item.id === action.payload ? { ...item, quantity: item.quantity + 1 } : item
      );
    case "DECREASE":
      return state
        .map((item) =>
          item.id === action.payload ? { ...item, quantity: Math.max(0, item.quantity - 1) } : item
        )
        .filter((item) => item.quantity > 0);
    case "CLEAR":
      return [];
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, []);
  const [hasHydrated, setHasHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedCart = window.localStorage.getItem(STORAGE_KEY);
      if (savedCart) {
        dispatch({ type: "HYDRATE", payload: JSON.parse(savedCart) });
      }
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    } finally {
      setHasHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (hasHydrated) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    }
  }, [hasHydrated, items]);

  const value = useMemo(() => {
    const totals = calculateCartTotals(items);

    return {
      items,
      hasHydrated,
      totals,
      addToCart(service) {
        dispatch({ type: "ADD_ITEM", payload: service });
        toast.success("Service Added Successfully");
      },
      removeFromCart(id) {
        dispatch({ type: "REMOVE_ITEM", payload: id });
        toast.info("Service Removed");
      },
      increaseQuantity(id) {
        dispatch({ type: "INCREASE", payload: id });
      },
      decreaseQuantity(id) {
        dispatch({ type: "DECREASE", payload: id });
      },
      clearCart() {
        dispatch({ type: "CLEAR" });
      }
    };
  }, [items, hasHydrated]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}
