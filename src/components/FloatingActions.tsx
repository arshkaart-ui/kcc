"use client";

import { useCart } from "@/components/cart/CartProvider";
import { SITE } from "@/data/site";
import { formatINR } from "@/data/menu";
import { telHref, whatsappHref } from "@/lib/order";

/** Mobile-only floating Call + WhatsApp buttons and a sticky view-cart bar. */
export function FloatingActions() {
  const { count, subtotal, openCart } = useCart();

  return (
    <>
      <div className="fixed bottom-20 right-3 z-40 flex flex-col gap-2 lg:hidden">
        <a
          href={whatsappHref("Hello Kindi Chicken Corner, I would like to place an order.")}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-kcc-green text-xl text-white shadow-lift"
        >
          💬
        </a>
        <a
          href={telHref()}
          aria-label={`Call ${SITE.phone.display}`}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-kcc-red text-xl text-white shadow-lift"
        >
          📞
        </a>
      </div>

      {count > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-30 px-3 pb-3 lg:hidden">
          <button
            type="button"
            onClick={openCart}
            className="flex w-full items-center justify-between rounded-full bg-kcc-red px-5 py-3 text-white shadow-lift"
          >
            <span className="text-sm font-bold">
              🛒 {count} item{count === 1 ? "" : "s"} · {formatINR(subtotal)}
            </span>
            <span className="text-sm font-extrabold uppercase tracking-wide">View cart →</span>
          </button>
        </div>
      )}
    </>
  );
}
