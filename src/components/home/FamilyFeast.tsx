"use client";

import { FAMILY_FEASTS, formatINR, getItem, feastTotal } from "@/data/menu";
import { SectionHeading } from "@/components/SectionHeading";
import { useCart } from "@/components/cart/CartProvider";

export function FamilyFeast() {
  const { add, openCart } = useCart();

  return (
    <section
      className="bg-kcc-green py-10 sm:py-14"
      aria-labelledby="feast-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          title="Family Feast Suggestions"
          subtitle="Ready-made combinations built from the regular menu — every dish is priced exactly as on the menu card, nothing extra."
          script="Feed the whole table"
          tone="dark"
          href="/menu"
          linkLabel="Build your own"
        />

        <div className="grid grid-cols-1 gap-4 min-[560px]:grid-cols-2 lg:grid-cols-4">
          {FAMILY_FEASTS.map((feast) => {
            const total = feastTotal(feast.lines);
            return (
              <article
                key={feast.id}
                className="flex h-full flex-col rounded-kcc-lg bg-white p-4 shadow-card transition duration-200 hover:-translate-y-1 hover:shadow-lift"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-base font-extrabold text-stone-900">{feast.title}</h3>
                  <span className="shrink-0 rounded-full bg-kcc-yellow px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-stone-900">
                    {feast.serves}
                  </span>
                </div>
                {feast.note && (
                  <p className="mt-1 text-[11px] font-semibold text-kcc-red">{feast.note}</p>
                )}

                <ul className="mt-3 flex-1 divide-y divide-stone-100 text-sm">
                  {feast.lines.map((line) => {
                    const item = getItem(line.id);
                    if (!item) return null;
                    const variant = item.variants[line.variant] ?? item.variants[0];
                    return (
                      <li key={`${line.id}-${line.variant}`} className="flex items-start justify-between gap-2 py-1.5">
                        <span className="text-stone-600">
                          {item.name}
                          <span className="block text-[11px] text-stone-400">
                            {variant.label} × {line.qty}
                          </span>
                        </span>
                        <span className="shrink-0 font-semibold text-stone-800">
                          {formatINR(variant.price * line.qty)}
                        </span>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-3 flex items-center justify-between border-t border-dashed border-stone-200 pt-3">
                  <span className="text-xs font-bold uppercase tracking-wide text-stone-500">
                    Total
                  </span>
                  <span className="text-lg font-extrabold text-kcc-red">{formatINR(total)}</span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    feast.lines.forEach((line) => add(line.id, line.variant, line.qty));
                    openCart();
                  }}
                  className="mt-3 w-full rounded-full bg-kcc-green py-2.5 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-kcc-green-dark"
                >
                  Add feast to cart
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
