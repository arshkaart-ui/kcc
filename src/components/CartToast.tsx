"use client";

import { useCart } from "@/components/cart/CartProvider";

export function CartToast() {
  const { toast } = useCart();
  if (!toast) return null;

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-24 z-[60] flex justify-center px-4 lg:bottom-8"
    >
      <p className="animate-pop rounded-full bg-kcc-green px-4 py-2 text-sm font-semibold text-white shadow-lift">
        ✓ {toast}
      </p>
    </div>
  );
}
