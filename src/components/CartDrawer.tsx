"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { categoryImage, formatINR } from "@/data/menu";
import { SITE } from "@/data/site";
import { useCart } from "@/components/cart/CartProvider";
import { useShopStatus } from "@/components/ShopStatus";
import {
  EMPTY_ORDER,
  buildOrderMessage,
  telHref,
  whatsappHref,
  type OrderDetails,
} from "@/lib/order";

type Step = "cart" | "checkout" | "done";

const inputClass =
  "w-full rounded-kcc border border-stone-200 bg-white px-3 py-2.5 text-sm text-stone-800 placeholder:text-stone-400 focus:border-kcc-red";

export function CartDrawer() {
  const { isOpen, closeCart, entries, subtotal, count, setQty, remove, clear } = useCart();
  const status = useShopStatus();
  const open = status?.open ?? true;

  const [step, setStep] = useState<Step>("cart");
  const [details, setDetails] = useState<OrderDetails>(EMPTY_ORDER);
  const [errors, setErrors] = useState<Partial<Record<keyof OrderDetails, string>>>({});
  const [orderUrl, setOrderUrl] = useState("");

  useEffect(() => {
    if (isOpen) setStep("cart");
  }, [isOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeCart]);

  function update<K extends keyof OrderDetails>(key: K, value: OrderDetails[K]) {
    setDetails((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function placeOrder() {
    const next: Partial<Record<keyof OrderDetails, string>> = {};
    if (details.name.trim().length < 2) next.name = "Please enter your name.";
    if (details.phone.replace(/\D/g, "").length < 10)
      next.phone = "Enter a 10-digit mobile number.";
    if (details.fulfilment === "Delivery" && details.address.trim().length < 6)
      next.address = "Please enter the delivery address.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const url = whatsappHref(buildOrderMessage(entries, subtotal, details));
    setOrderUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
    setStep("done");
    clear();
  }

  return (
    <div className={`fixed inset-0 z-50 ${isOpen ? "" : "pointer-events-none"}`}>
      <div
        onClick={closeCart}
        aria-hidden
        className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Your cart and checkout"
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-lift transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* head */}
        <div className="flex items-center justify-between gap-3 bg-kcc-red px-4 py-3 text-white">
          <div>
            <h2 className="text-base font-extrabold">
              {step === "cart" ? "Your cart" : step === "checkout" ? "Checkout" : "Order sent"}
            </h2>
            <p className="text-[11px] font-medium text-kcc-yellow">
              {count > 0 ? `${count} item${count === 1 ? "" : "s"} · ${formatINR(subtotal)}` : SITE.hours.label}
            </p>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-lg font-bold transition hover:bg-white/30"
          >
            ×
          </button>
        </div>

        {!open && (
          <p className="flex items-start gap-2 bg-kcc-yellow px-4 py-2.5 text-[12px] font-semibold text-stone-900">
            <span aria-hidden>🌙</span>
            The shop is closed right now. Ordering is disabled — we take orders{" "}
            {SITE.hours.label}.
          </p>
        )}

        {/* body */}
        <div className="flex-1 overflow-y-auto px-4 py-4">
          {step === "cart" && (
            <>
              {entries.length === 0 ? (
                <div className="flex flex-col items-center gap-3 py-14 text-center">
                  <span className="text-5xl" aria-hidden>
                    🍗
                  </span>
                  <p className="text-base font-semibold text-stone-800">Your cart is empty</p>
                  <p className="max-w-[16rem] text-sm text-stone-500">
                    Add dishes from the menu and they will stay here even if you refresh.
                  </p>
                  <Link
                    href="/menu"
                    onClick={closeCart}
                    className="mt-1 rounded-full bg-kcc-red px-5 py-2.5 text-sm font-bold text-white transition hover:bg-kcc-red-dark"
                  >
                    Browse the menu
                  </Link>
                </div>
              ) : (
                <ul className="flex flex-col gap-3">
                  {entries.map((entry) => (
                    <li
                      key={entry.key}
                      className="flex gap-3 rounded-kcc border border-stone-100 bg-white p-2.5 shadow-card"
                    >
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-kcc bg-kcc-peach">
                        <Image
                          src={entry.item.image ?? categoryImage(entry.item.category)}
                          alt={entry.item.name}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm font-semibold leading-snug text-stone-900">
                            {entry.item.name}
                          </p>
                          <button
                            type="button"
                            onClick={() => remove(entry.itemId, entry.variant)}
                            className="text-xs font-semibold text-stone-400 transition hover:text-kcc-red"
                            aria-label={`Remove ${entry.item.name} from cart`}
                          >
                            Remove
                          </button>
                        </div>
                        <p className="text-[11px] text-stone-500">{entry.variantLabel}</p>
                        <div className="mt-2 flex items-center justify-between">
                          <div className="flex items-center gap-1 rounded-full border border-stone-200 px-1 py-0.5">
                            <button
                              type="button"
                              onClick={() => setQty(entry.itemId, entry.variant, entry.qty - 1)}
                              aria-label={`Reduce ${entry.item.name}`}
                              className="flex h-7 w-7 items-center justify-center rounded-full text-base font-bold text-kcc-red transition hover:bg-kcc-red-soft"
                            >
                              −
                            </button>
                            <span className="w-6 text-center text-sm font-bold text-stone-900">
                              {entry.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => setQty(entry.itemId, entry.variant, entry.qty + 1)}
                              aria-label={`Add one more ${entry.item.name}`}
                              className="flex h-7 w-7 items-center justify-center rounded-full text-base font-bold text-kcc-red transition hover:bg-kcc-red-soft"
                            >
                              +
                            </button>
                          </div>
                          <p className="text-sm font-bold text-kcc-red">
                            {formatINR(entry.lineTotal)}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              {entries.length > 0 && (
                <button
                  type="button"
                  onClick={clear}
                  className="mt-4 text-xs font-semibold text-stone-400 underline transition hover:text-kcc-red"
                >
                  Clear cart
                </button>
              )}
            </>
          )}

          {step === "checkout" && (
            <form
              id="kcc-checkout"
              className="flex flex-col gap-4"
              noValidate
              onSubmit={(event) => event.preventDefault()}
            >
              <div className="grid gap-3">
                <label className="block text-sm">
                  <span className="mb-1 block font-semibold text-stone-700">Your name *</span>
                  <input
                    className={inputClass}
                    value={details.name}
                    onChange={(e) => update("name", e.target.value)}
                    placeholder="e.g. Rahul"
                    autoComplete="name"
                  />
                  {errors.name && (
                    <span className="mt-1 block text-xs font-semibold text-kcc-red">
                      {errors.name}
                    </span>
                  )}
                </label>

                <label className="block text-sm">
                  <span className="mb-1 block font-semibold text-stone-700">Mobile number *</span>
                  <input
                    className={inputClass}
                    value={details.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    placeholder="10-digit mobile number"
                    inputMode="tel"
                    autoComplete="tel"
                  />
                  {errors.phone && (
                    <span className="mt-1 block text-xs font-semibold text-kcc-red">
                      {errors.phone}
                    </span>
                  )}
                </label>

                <fieldset>
                  <legend className="mb-1 font-semibold text-stone-700">Order type *</legend>
                  <div className="flex gap-2">
                    {(["Delivery", "Pickup"] as const).map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => update("fulfilment", option)}
                        aria-pressed={details.fulfilment === option}
                        className={`flex-1 rounded-full border px-4 py-2 text-sm font-semibold transition ${
                          details.fulfilment === option
                            ? "border-kcc-red bg-kcc-red text-white"
                            : "border-stone-200 bg-white text-stone-600 hover:border-kcc-red hover:text-kcc-red"
                        }`}
                      >
                        {option === "Delivery" ? "🛵 Delivery" : "🏪 Pickup"}
                      </button>
                    ))}
                  </div>
                </fieldset>

                {details.fulfilment === "Delivery" && (
                  <label className="block text-sm">
                    <span className="mb-1 block font-semibold text-stone-700">
                      Delivery address *
                    </span>
                    <textarea
                      className={`${inputClass} min-h-[76px]`}
                      value={details.address}
                      onChange={(e) => update("address", e.target.value)}
                      placeholder="House / street / landmark"
                      autoComplete="street-address"
                    />
                    {errors.address && (
                      <span className="mt-1 block text-xs font-semibold text-kcc-red">
                        {errors.address}
                      </span>
                    )}
                    <span className="mt-1 block text-[11px] text-stone-500">
                      Delivery area: {SITE.delivery.areas} · Charge: {SITE.delivery.charge} ·
                      Minimum order: {SITE.delivery.minimumOrder}
                    </span>
                  </label>
                )}

                <fieldset>
                  <legend className="mb-1 font-semibold text-stone-700">Payment *</legend>
                  <div className="flex gap-2">
                    {(["Cash on delivery", "UPI on delivery"] as const).map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => update("payment", option)}
                        aria-pressed={details.payment === option}
                        className={`flex-1 rounded-full border px-3 py-2 text-[13px] font-semibold transition ${
                          details.payment === option
                            ? "border-kcc-green bg-kcc-green text-white"
                            : "border-stone-200 bg-white text-stone-600 hover:border-kcc-green hover:text-kcc-green"
                        }`}
                      >
                        {option === "Cash on delivery" ? "💵 Cash" : "📱 UPI"}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <label className="block text-sm">
                  <span className="mb-1 block font-semibold text-stone-700">
                    Note for the kitchen (optional)
                  </span>
                  <textarea
                    className={`${inputClass} min-h-[64px]`}
                    value={details.note}
                    onChange={(e) => update("note", e.target.value)}
                    placeholder="Less spicy, extra raita, call before delivery…"
                  />
                </label>
              </div>
            </form>
          )}

          {step === "done" && (
            <div className="flex flex-col items-center gap-3 py-10 text-center">
              <span className="text-5xl" aria-hidden>
                ✅
              </span>
              <h3 className="text-lg font-bold text-stone-900">WhatsApp should be open now</h3>
              <p className="max-w-[18rem] text-sm text-stone-500">
                Your itemised order is filled in for you. Press send in WhatsApp and the shop will
                confirm the total, delivery charge and time.
              </p>
              {orderUrl && (
                <a
                  href={orderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-kcc-green px-5 py-2.5 text-sm font-bold text-white transition hover:bg-kcc-green-dark"
                >
                  Open WhatsApp again
                </a>
              )}
              <button
                type="button"
                onClick={() => {
                  setStep("cart");
                  closeCart();
                }}
                className="text-sm font-semibold text-kcc-red underline"
              >
                Start a new order
              </button>
            </div>
          )}
        </div>

        {/* foot */}
        {entries.length > 0 && step !== "done" && (
          <div className="border-t border-stone-100 bg-white px-4 py-3">
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-stone-600">Item total</span>
              <span className="text-lg font-extrabold text-kcc-red">{formatINR(subtotal)}</span>
            </div>
            <p className="mt-1 text-[11px] text-stone-500">
              Delivery charge: {SITE.delivery.charge} — confirmed by the shop on WhatsApp.
            </p>

            {step === "cart" ? (
              <button
                type="button"
                onClick={() => setStep("checkout")}
                className="mt-3 w-full rounded-full bg-kcc-red py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-kcc-red-dark"
              >
                Proceed to checkout
              </button>
            ) : (
              <div className="mt-3 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={placeOrder}
                  disabled={!open}
                  className="w-full rounded-full bg-kcc-green py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-kcc-green-dark disabled:cursor-not-allowed disabled:bg-stone-300 disabled:text-stone-500"
                >
                  Order on WhatsApp · {formatINR(subtotal)}
                </button>
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setStep("cart")}
                    className="text-xs font-semibold text-stone-500 underline"
                  >
                    ← Back to cart
                  </button>
                  <a
                    href={telHref()}
                    className="text-xs font-semibold text-kcc-red underline"
                  >
                    Or call {SITE.phone.display} to order
                  </a>
                </div>
              </div>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
