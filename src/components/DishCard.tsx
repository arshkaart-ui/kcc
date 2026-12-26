"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { categoryImage, formatINR, type MenuItem } from "@/data/menu";
import { useCart } from "@/components/cart/CartProvider";
import { VegMark } from "@/components/VegMark";

type DishCardProps = {
  item: MenuItem;
  sizes?: string;
  priority?: boolean;
};

export function DishCard({
  item,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 92vw",
  priority = false,
}: DishCardProps) {
  const { entries, add, setQty } = useCart();
  const [variantIndex, setVariantIndex] = useState(0);

  const line = useMemo(
    () => entries.find((e) => e.key === `${item.id}::${variantIndex}`),
    [entries, item.id, variantIndex],
  );
  const qty = line?.qty ?? 0;
  const variant = item.variants[variantIndex] ?? item.variants[0];
  const isSamplePhoto = !item.image;
  const image = item.image ?? categoryImage(item.category);
  const single = item.variants.length === 1;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-kcc bg-white shadow-card transition duration-200 hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-kcc-peach">
        <Image
          src={image}
          alt={`${item.name} — ${item.veg ? "vegetarian" : item.egg ? "egg dish" : "non-vegetarian"} dish at Kindi Chicken Corner`}
          fill
          sizes={sizes}
          priority={priority}
          quality={75}
          className="object-cover transition duration-300 group-hover:scale-[1.04]"
        />
        <span className="absolute right-2 top-2">
          <VegMark veg={item.veg} egg={item.egg} />
        </span>
        {isSamplePhoto && (
          <span className="absolute bottom-2 left-2 rounded-full bg-white/90 px-2 py-[3px] text-[10px] font-semibold text-stone-600">
            📷 sample photo
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-3 sm:p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-[15px] font-semibold leading-snug text-stone-900">{item.name}</h3>
        </div>

        {item.description && (
          <p className="text-xs leading-relaxed text-stone-500">{item.description}</p>
        )}

        {single ? (
          <p className="text-[11px] font-semibold uppercase tracking-wide text-stone-500">
            {item.variants[0].label}
          </p>
        ) : (
          <div
            className="flex flex-wrap gap-1.5"
            role="group"
            aria-label={`${item.name} portion`}
          >
            {item.variants.map((v, i) => (
              <button
                key={v.label}
                type="button"
                onClick={() => setVariantIndex(i)}
                aria-pressed={i === variantIndex}
                className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition ${
                  i === variantIndex
                    ? "border-kcc-red bg-kcc-red text-white"
                    : "border-stone-200 bg-white text-stone-600 hover:border-kcc-red hover:text-kcc-red"
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        )}

        <div className="mt-auto flex items-baseline gap-2 pt-1">
          <span className="text-lg font-bold text-kcc-red">{formatINR(variant.price)}</span>
          {item.unit && <span className="text-[11px] text-stone-500">{item.unit}</span>}
        </div>

        {qty === 0 ? (
          <button
            type="button"
            onClick={() => add(item.id, variantIndex, 1)}
            className="w-full rounded-full bg-kcc-red py-2.5 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-kcc-red-dark active:scale-[0.98]"
          >
            Add
          </button>
        ) : (
          <div className="flex items-center justify-between rounded-full bg-kcc-red px-1 py-1 text-white">
            <button
              type="button"
              onClick={() => setQty(item.id, variantIndex, qty - 1)}
              aria-label={`Remove one ${item.name}`}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-lg font-bold transition hover:bg-white/25"
            >
              −
            </button>
            <span aria-live="polite" className="text-sm font-bold">
              {qty}
            </span>
            <button
              type="button"
              onClick={() => add(item.id, variantIndex, 1)}
              aria-label={`Add one more ${item.name}`}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-lg font-bold transition hover:bg-white/25"
            >
              +
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
