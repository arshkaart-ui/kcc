"use client";

import { useEffect, useState } from "react";
import { getShopStatus, type ShopStatus } from "@/lib/hours";
import { SITE } from "@/data/site";

/**
 * Shop status is only known after mount (it depends on the visitor's clock),
 * so we start with null to keep server and client markup identical.
 */
export function useShopStatus(): ShopStatus | null {
  const [status, setStatus] = useState<ShopStatus | null>(null);

  useEffect(() => {
    const update = () => setStatus(getShopStatus());
    update();
    const id = window.setInterval(update, 30_000);
    document.addEventListener("visibilitychange", update);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return status;
}

export function StatusPill({ className = "" }: { className?: string }) {
  const status = useShopStatus();

  if (!status) {
    return (
      <span
        className={`inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-semibold text-white ${className}`}
        title={`Shop timing: ${SITE.hours.label}`}
      >
        <span className="h-2 w-2 animate-pulse rounded-full bg-white/70" aria-hidden />
        {SITE.hours.label.replace(" (IST)", "")}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-semibold text-white ${
        status.open ? "bg-emerald-600/90" : "bg-black/35"
      } ${className}`}
      title={`Shop timing: ${SITE.hours.label}`}
    >
      <span
        className={`h-2 w-2 rounded-full ${status.open ? "bg-kcc-yellow" : "bg-white/70"}`}
        aria-hidden
      />
      {status.open ? "Open now" : "Closed now"}
      <span className="hidden font-medium opacity-90 sm:inline">· {status.istTime} IST</span>
    </span>
  );
}
