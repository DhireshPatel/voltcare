"use client";

import { Toaster } from "sonner";
import { CartProvider } from "../context/CartContext";

export default function Providers({ children }) {
  return (
    <CartProvider>
      {children}
      <Toaster position="bottom-right" richColors closeButton duration={2600} />
    </CartProvider>
  );
}
