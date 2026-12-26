"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { SITE } from "@/data/site";
import { useCart } from "@/components/cart/CartProvider";
import { StatusPill } from "@/components/ShopStatus";
import { telHref } from "@/lib/order";

function SearchField({ className = "" }: { className?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const [value, setValue] = useState("");

  // Clear the box when the visitor moves to another page.
  useEffect(() => {
    setValue("");
  }, [pathname]);

  return (
    <form
      role="search"
      className={className}
      onSubmit={(event) => {
        event.preventDefault();
        const next = value.trim();
        router.push(next ? `/menu?q=${encodeURIComponent(next)}` : "/menu");
      }}
    >
      <label className="sr-only" htmlFor="kcc-search">
        Search dishes
      </label>
      <div className="relative">
        <span
          aria-hidden
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-base text-stone-400"
        >
          🔍
        </span>
        <input
          id="kcc-search"
          type="search"
          inputMode="search"
          autoComplete="off"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Search dishes, e.g. butter chicken"
          className="w-full rounded-full border border-white/40 bg-white py-2.5 pl-10 pr-4 text-sm text-stone-800 placeholder:text-stone-400 focus:border-kcc-yellow"
        />
      </div>
    </form>
  );
}

export function Header() {
  const { count, openCart } = useCart();
  const pathname = usePathname();
  // The menu page has its own instant search + filters, so the header box is
  // hidden there to avoid two search fields on screen.
  const showSearch = pathname !== "/menu";

  return (
    <header className="sticky top-0 z-40 bg-gradient-to-b from-kcc-red to-kcc-red-dark shadow-header">
      <div className="mx-auto flex max-w-7xl items-center gap-2 px-3 py-2.5 sm:gap-3 sm:px-6 sm:py-3">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2"
          aria-label="Kindi Chicken Corner home"
        >
          <Image
            src="/images/logo.png"
            alt="Kindi Chicken Corner (KCC) rooster logo"
            width={56}
            height={56}
            priority
            className="h-11 w-11 rounded-full bg-white object-contain p-[3px] sm:h-14 sm:w-14"
          />
          <span className="hidden leading-tight sm:block">
            <span className="block text-[15px] font-extrabold tracking-tight text-white sm:text-lg">
              Kindi Chicken Corner
            </span>
            <span className="block text-[11px] font-semibold text-kcc-yellow">
              Tandoori · Curries · Fish Fry
            </span>
          </span>
        </Link>

        <StatusPill className="hidden md:inline-flex" />

        {showSearch && (
          <SearchField className="ml-auto hidden w-full max-w-sm md:ml-4 md:block lg:max-w-md" />
        )}

        <div className={showSearch ? "ml-auto flex items-center gap-1.5 sm:gap-2 md:ml-0" : "ml-auto flex items-center gap-1.5 sm:gap-2"}>
          <a
            href={telHref()}
            className="hidden items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-kcc-red transition hover:bg-kcc-yellow sm:inline-flex"
          >
            📞 <span className="hidden lg:inline">{SITE.phone.display}</span>
            <span className="lg:hidden">Call</span>
          </a>

          <button
            type="button"
            onClick={openCart}
            aria-label={`Open cart, ${count} item${count === 1 ? "" : "s"}`}
            className="relative inline-flex items-center gap-2 rounded-full bg-kcc-yellow px-3 py-2 text-sm font-bold text-stone-900 transition hover:brightness-95 sm:px-4"
          >
            🛒
            <span className="hidden sm:inline">Cart</span>
            <span
              className={`min-w-[22px] rounded-full px-1.5 py-0.5 text-center text-xs font-extrabold ${
                count > 0 ? "bg-kcc-red text-white" : "bg-white text-stone-500"
              }`}
            >
              {count}
            </span>
          </button>
        </div>
      </div>

      {/* mobile search + status row */}
      <div className="border-t border-white/20 px-3 pb-2.5 pt-2 md:hidden">
        {showSearch && <SearchField />}
        <div className={`flex items-center justify-between gap-2 ${showSearch ? "mt-2" : ""}`}>
          <StatusPill />
          <a
            href={telHref()}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-bold text-white"
          >
            📞 {SITE.phone.display}
          </a>
        </div>
      </div>
    </header>
  );
}
