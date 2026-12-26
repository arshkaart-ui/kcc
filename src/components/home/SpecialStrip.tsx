"use client";

import Link from "next/link";
import { formatINR, getItem } from "@/data/menu";
import { useCart } from "@/components/cart/CartProvider";

const SPECIAL = getItem("kindi-chicken-spl");

export function SpecialStrip() {
  const { add, openCart } = useCart();
  if (!SPECIAL) return null;

  return (
    <section
      aria-labelledby="special-title"
      className="bg-gradient-to-r from-kcc-red-dark via-kcc-red to-kcc-red-dark py-8 sm:py-10"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 px-4 text-center sm:px-6 lg:flex-row lg:justify-between lg:text-left">
        <div>
          <p className="font-script text-2xl text-kcc-yellow sm:text-3xl">Today&apos;s special</p>
          <h2
            id="special-title"
            className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl"
          >
            Kindi Chicken Spl
          </h2>
          <p className="mt-1 text-sm font-semibold text-white/85">
            The house special — half or full, made fresh.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {SPECIAL.variants.map((variant, index) => (
            <button
              key={variant.label}
              type="button"
              onClick={() => {
                add(SPECIAL.id, index, 1);
                openCart();
              }}
              className="group rounded-kcc bg-white px-5 py-3 text-left shadow-card transition hover:-translate-y-0.5 hover:shadow-lift"
            >
              <span className="block text-[11px] font-bold uppercase tracking-wide text-kcc-red">
                {variant.label}
              </span>
              <span className="block text-xl font-extrabold text-stone-900">
                {formatINR(variant.price)}
              </span>
              <span className="text-[11px] font-bold text-kcc-red group-hover:underline">
                Add to cart +
              </span>
            </button>
          ))}
          <Link
            href="/menu"
            className="rounded-full bg-kcc-yellow px-6 py-3 text-sm font-bold uppercase tracking-wide text-stone-900 transition hover:brightness-95"
          >
            Order now
          </Link>
        </div>
      </div>
    </section>
  );
}
