"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { ITEM_MAP, type MenuItem } from "@/data/menu";

export type CartLine = { itemId: string; variant: number; qty: number };

export type CartEntry = {
  key: string;
  itemId: string;
  variant: number;
  qty: number;
  item: MenuItem;
  variantLabel: string;
  unitPrice: number;
  lineTotal: number;
};

const STORAGE_KEY = "kcc-cart-v1";

type CartContextValue = {
  entries: CartEntry[];
  count: number;
  subtotal: number;
  ready: boolean;
  isOpen: boolean;
  toast: string | null;
  add: (itemId: string, variant: number, qty?: number) => void;
  setQty: (itemId: string, variant: number, qty: number) => void;
  remove: (itemId: string, variant: number) => void;
  clear: () => void;
  openCart: () => void;
  closeCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

const lineKey = (itemId: string, variant: number) => `${itemId}::${variant}`;

function normalise(raw: unknown): CartLine[] {
  if (!Array.isArray(raw)) return [];
  const lines: CartLine[] = [];
  for (const entry of raw) {
    if (!entry || typeof entry !== "object") continue;
    const { itemId, variant, qty } = entry as Record<string, unknown>;
    if (typeof itemId !== "string" || !ITEM_MAP[itemId]) continue;
    const item = ITEM_MAP[itemId];
    const v = typeof variant === "number" && item.variants[variant] ? variant : 0;
    const q = typeof qty === "number" && Number.isFinite(qty) ? Math.max(0, Math.round(qty)) : 0;
    if (q > 0) lines.push({ itemId, variant: v, qty: Math.min(q, 99) });
  }
  return lines;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) setLines(normalise(JSON.parse(stored)));
    } catch {
      /* ignore corrupt storage */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* storage may be unavailable (private mode) */
    }
  }, [lines, ready]);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 2200);
    return () => window.clearTimeout(id);
  }, [toast]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const add = useCallback((itemId: string, variant: number, qty = 1) => {
    const item = ITEM_MAP[itemId];
    if (!item) return;
    setLines((prev) => {
      const key = lineKey(itemId, variant);
      const existing = prev.find((l) => lineKey(l.itemId, l.variant) === key);
      if (existing) {
        return prev.map((l) =>
          lineKey(l.itemId, l.variant) === key
            ? { ...l, qty: Math.min(l.qty + qty, 99) }
            : l,
        );
      }
      return [...prev, { itemId, variant, qty }];
    });
    setToast(`${item.name} added to cart`);
  }, []);

  const setQty = useCallback((itemId: string, variant: number, qty: number) => {
    setLines((prev) => {
      const key = lineKey(itemId, variant);
      if (qty <= 0) return prev.filter((l) => lineKey(l.itemId, l.variant) !== key);
      return prev.map((l) =>
        lineKey(l.itemId, l.variant) === key ? { ...l, qty: Math.min(qty, 99) } : l,
      );
    });
  }, []);

  const remove = useCallback((itemId: string, variant: number) => {
    setLines((prev) => prev.filter((l) => lineKey(l.itemId, l.variant) !== lineKey(itemId, variant)));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const entries = useMemo<CartEntry[]>(
    () =>
      lines.map((line) => {
        const item = ITEM_MAP[line.itemId];
        const variant = item.variants[line.variant] ?? item.variants[0];
        return {
          key: lineKey(line.itemId, line.variant),
          itemId: line.itemId,
          variant: line.variant,
          qty: line.qty,
          item,
          variantLabel: variant.label,
          unitPrice: variant.price,
          lineTotal: variant.price * line.qty,
        };
      }),
    [lines],
  );

  const value = useMemo<CartContextValue>(() => {
    const count = entries.reduce((sum, e) => sum + e.qty, 0);
    const subtotal = entries.reduce((sum, e) => sum + e.lineTotal, 0);
    return {
      entries,
      count,
      subtotal,
      ready,
      isOpen,
      toast,
      add,
      setQty,
      remove,
      clear,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
    };
  }, [entries, ready, isOpen, toast, add, setQty, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
