import type { Metadata } from "next";
import { MenuBrowser } from "@/components/menu/MenuBrowser";

export const metadata: Metadata = {
  title: "Full Menu & Prices | Kindi Chicken Corner (KCC)",
  description:
    "Complete KCC menu with prices: main course chicken and mutton, tandoori, paneer tikka, fish fry, veg dishes, egg dishes, snacks and roti & naan. Half/Full portions, fish by weight, roti per piece.",
  alternates: { canonical: "/menu" },
};

export const dynamic = "force-dynamic";

type SearchParams = Promise<{ category?: string | string[]; q?: string | string[] }>;

function first(value?: string | string[]) {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

export default async function MenuPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const category = first(params.category) || "all";
  const query = first(params.q);

  return <MenuBrowser initialCategory={category} initialQuery={query} />;
}
