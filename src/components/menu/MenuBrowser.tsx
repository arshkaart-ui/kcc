"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { CATEGORIES, MENU_ITEMS, type CategoryId } from "@/data/menu";
import { SITE } from "@/data/site";
import { DishCard } from "@/components/DishCard";
import { useShopStatus } from "@/components/ShopStatus";

type DietFilter = "all" | "veg" | "nonveg";

const DIET_OPTIONS: { id: DietFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "veg", label: "🌿 Veg only" },
  { id: "nonveg", label: "🍗 Non-veg" },
];

type MenuBrowserProps = {
  initialCategory: string;
  initialQuery: string;
};

export function MenuBrowser({ initialCategory, initialQuery }: MenuBrowserProps) {
  const [category, setCategory] = useState<string>(initialCategory);
  const [query, setQuery] = useState(initialQuery);
  const [diet, setDiet] = useState<DietFilter>("all");
  const status = useShopStatus();

  // Keep local state in sync when the URL changes (header search, back button).
  useEffect(() => setCategory(initialCategory), [initialCategory]);
  useEffect(() => setQuery(initialQuery), [initialQuery]);

  /** Shareable URL without a server round trip. */
  function syncUrl(nextCategory: string, nextQuery: string) {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams();
    if (nextCategory && nextCategory !== "all") params.set("category", nextCategory);
    if (nextQuery.trim()) params.set("q", nextQuery.trim());
    const search = params.toString();
    window.history.replaceState(null, "", search ? `/menu?${search}` : "/menu");
  }

  function chooseCategory(next: string) {
    setCategory(next);
    syncUrl(next, query);
  }

  function typeQuery(next: string) {
    setQuery(next);
    syncUrl(category, next);
  }

  const activeCategory = CATEGORIES.find((c) => c.id === category);
  const needle = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      if (activeCategory && item.category !== activeCategory.id) return false;
      if (diet === "veg" && !item.veg) return false;
      if (diet === "nonveg" && item.veg) return false;
      if (needle) {
        const haystack = `${item.name} ${item.description ?? ""} ${item.unit ?? ""}`.toLowerCase();
        if (!haystack.includes(needle)) return false;
      }
      return true;
    });
  }, [activeCategory, diet, needle]);

  const groups = useMemo(
    () =>
      CATEGORIES.map((cat) => ({
        category: cat,
        items: filtered.filter((item) => item.category === cat.id),
      })).filter((group) => group.items.length > 0),
    [filtered],
  );

  const filtersActive = Boolean(activeCategory) || Boolean(query.trim()) || diet !== "all";

  return (
    <main className="pb-8">
      {/* page head */}
      <section className="bg-gradient-to-b from-kcc-red-soft to-kcc-cream px-4 pb-6 pt-8 sm:px-6 sm:pt-10">
        <div className="mx-auto max-w-7xl">
          <p className="font-script text-xl text-kcc-red sm:text-2xl">Everything we cook</p>
          <h1 className="text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
            Our Menu
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-stone-600">
            {MENU_ITEMS.length} dishes · Half/Full portions, fish by weight, roti &amp; naan per
            piece. Prices in INR — no discounts, no fake strike-throughs.
          </p>
        </div>
      </section>

      {/* closed banner */}
      {status && !status.open && (
        <div className="bg-kcc-yellow px-4 py-3 text-center text-sm font-semibold text-stone-900 sm:px-6">
          🌙 The shop is closed right now ({SITE.hours.label}). You can still browse and fill your
          cart — ordering opens at 10 AM IST.
        </div>
      )}

      {/* search + diet filter */}
      <div className="mx-auto mt-6 max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col gap-3 rounded-kcc bg-white p-3 shadow-card sm:p-4">
          <form
            role="search"
            onSubmit={(event) => event.preventDefault()}
            className="flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <label className="flex-1">
              <span className="sr-only">Search dishes on this page</span>
              <div className="relative">
                <span
                  aria-hidden
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-base text-stone-400"
                >
                  🔍
                </span>
                <input
                  type="search"
                  autoComplete="off"
                  value={query}
                  onChange={(event) => typeQuery(event.target.value)}
                  placeholder="Search dishes, e.g. tikka, naan, fish"
                  className="w-full rounded-full border border-stone-200 bg-white py-2.5 pl-10 pr-4 text-sm text-stone-800 placeholder:text-stone-400 focus:border-kcc-red"
                />
              </div>
            </label>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter dishes">
              {DIET_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setDiet(option.id)}
                  aria-pressed={diet === option.id}
                  className={`rounded-full border px-4 py-2 text-xs font-bold transition sm:text-sm ${
                    diet === option.id
                      ? "border-kcc-green bg-kcc-green text-white"
                      : "border-stone-200 bg-white text-stone-600 hover:border-kcc-green hover:text-kcc-green"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </form>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-semibold text-stone-700" aria-live="polite">
              <span className="text-lg font-extrabold text-kcc-red">{filtered.length}</span>{" "}
              {filtered.length === 1 ? "dish" : "dishes"}
              {activeCategory ? ` in ${activeCategory.name}` : " on the menu"}
              {query.trim() ? ` matching “${query.trim()}”` : ""}
            </p>
            {filtersActive && (
              <button
                type="button"
                onClick={() => {
                  setCategory("all");
                  setQuery("");
                  setDiet("all");
                  syncUrl("all", "");
                }}
                className="text-xs font-bold text-kcc-red underline"
              >
                Clear all filters
              </button>
            )}
          </div>
        </div>
      </div>

      {/* category circles */}
      <nav aria-label="Menu categories" className="bg-white py-5 shadow-card mt-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <ul className="no-scrollbar -mx-4 flex gap-5 overflow-x-auto px-4 pb-1 sm:grid sm:grid-cols-5 sm:gap-4 lg:grid-cols-9">
            <li className="shrink-0 sm:shrink">
              <button
                type="button"
                onClick={() => chooseCategory("all")}
                className="group flex w-[86px] flex-col items-center gap-2 text-center sm:w-full"
                aria-current={!activeCategory ? "true" : undefined}
              >
                <span
                  className={`relative block aspect-square h-[86px] w-[86px] overflow-hidden rounded-full ring-2 transition sm:h-full sm:w-full ${
                    !activeCategory ? "ring-kcc-red" : "ring-white group-hover:ring-kcc-red"
                  }`}
                >
                  <Image
                    src="/images/hero.jpg"
                    alt="All dishes"
                    fill
                    sizes="(min-width: 640px) 12vw, 96px"
                    className="object-cover"
                  />
                </span>
                <span
                  className={`text-[12px] font-semibold sm:text-[13px] ${
                    !activeCategory ? "text-kcc-red" : "text-stone-700"
                  }`}
                >
                  All
                  <span className="block text-[10px] font-medium text-stone-400">
                    {MENU_ITEMS.length} items
                  </span>
                </span>
              </button>
            </li>

            {CATEGORIES.map((cat) => {
              const isActive = activeCategory?.id === cat.id;
              return (
                <li key={cat.id} className="shrink-0 sm:shrink">
                  <button
                    type="button"
                    onClick={() => chooseCategory(cat.id)}
                    className="group flex w-[86px] flex-col items-center gap-2 text-center sm:w-full"
                    aria-current={isActive ? "true" : undefined}
                  >
                    <span
                      className={`relative block aspect-square h-[86px] w-[86px] overflow-hidden rounded-full ring-2 transition sm:h-full sm:w-full ${
                        isActive ? "ring-kcc-red" : "ring-white group-hover:ring-kcc-red"
                      }`}
                    >
                      <Image
                        src={cat.image}
                        alt={`${cat.name} category`}
                        fill
                        sizes="(min-width: 640px) 12vw, 96px"
                        className="object-cover transition duration-300 group-hover:scale-110"
                      />
                    </span>
                    <span
                      className={`text-[12px] font-semibold leading-tight sm:text-[13px] ${
                        isActive ? "text-kcc-red" : "text-stone-700"
                      }`}
                    >
                      {cat.short}
                      <span className="block text-[10px] font-medium text-stone-400">
                        {MENU_ITEMS.filter((i) => i.category === cat.id).length} items
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      {/* grouped results */}
      <div className="mx-auto max-w-7xl px-4 pb-10 sm:px-6">
        {groups.length === 0 ? (
          <div className="mt-10 flex flex-col items-center gap-3 rounded-kcc bg-white p-10 text-center shadow-card">
            <span className="text-4xl" aria-hidden>
              🔍
            </span>
            <p className="text-base font-bold text-stone-800">No dishes matched your search</p>
            <p className="text-sm text-stone-500">
              Try “butter”, “tikka”, “naan” or clear the filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory("all");
                setQuery("");
                setDiet("all");
                syncUrl("all", "");
              }}
              className="rounded-full bg-kcc-red px-5 py-2.5 text-sm font-bold text-white transition hover:bg-kcc-red-dark"
            >
              Show full menu
            </button>
          </div>
        ) : (
          groups.map((group) => (
            <section
              key={group.category.id}
              className="mt-10"
              aria-labelledby={`h-${group.category.id}`}
            >
              <div className="mb-4 flex flex-wrap items-end justify-between gap-2 border-b border-stone-100 pb-2">
                <div>
                  <h2
                    id={`h-${group.category.id}`}
                    className="text-lg font-extrabold text-stone-900 sm:text-xl"
                  >
                    {group.category.name}
                  </h2>
                  <p className="text-xs text-stone-500 sm:text-sm">{group.category.blurb}</p>
                </div>
                <span className="rounded-full bg-kcc-green px-3 py-1 text-[11px] font-bold text-white">
                  {group.items.length} items
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:grid-cols-3">
                {group.items.map((item) => (
                  <DishCard
                    key={item.id}
                    item={item}
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                  />
                ))}
              </div>
            </section>
          ))
        )}

        <p className="mt-8 rounded-kcc bg-white p-4 text-[11px] leading-relaxed text-stone-500 shadow-card">
          📷 Cards marked “sample photo” use a category reference image while individual dish photos
          are being photographed — the dish name and price are always the real ones from the KCC
          menu card.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-kcc bg-kcc-peach p-4">
          <p className="text-sm font-semibold text-stone-700">
            Can&apos;t find something? Call us and we&apos;ll tell you what&apos;s available today.
          </p>
          <Link
            href="/"
            className="rounded-full border border-kcc-red px-4 py-2 text-xs font-bold text-kcc-red transition hover:bg-kcc-red hover:text-white sm:text-sm"
          >
            Back to home →
          </Link>
        </div>
      </div>
    </main>
  );
}
