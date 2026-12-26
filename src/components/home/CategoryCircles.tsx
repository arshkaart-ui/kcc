import Image from "next/image";
import Link from "next/link";
import { CATEGORIES, countByCategory } from "@/data/menu";

const ALL_CATEGORY = {
  id: "all",
  name: "All",
  image: "/images/hero.jpg",
};

export function CategoryCircles() {
  const list = [ALL_CATEGORY, ...CATEGORIES.map((c) => ({ id: c.id, name: c.short, image: c.image }))];

  return (
    <section className="bg-kcc-peach py-10 sm:py-14" aria-labelledby="categories-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 id="categories-title" className="mb-1 text-xl font-extrabold text-stone-900 sm:text-2xl">
          Shop by Category
        </h2>
        <p className="mb-6 text-sm text-stone-500">
          Pick a category and jump straight to the dishes.
        </p>

        <ul className="no-scrollbar -mx-4 flex snap-x gap-5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-4 sm:gap-4 sm:overflow-visible sm:px-0 lg:grid-cols-9">
          {list.map((category) => {
            const href = category.id === "all" ? "/menu" : `/menu?category=${category.id}`;
            const count =
              category.id === "all"
                ? undefined
                : countByCategory(category.id as (typeof CATEGORIES)[number]["id"]);
            return (
              <li key={category.id} className="shrink-0 snap-start sm:shrink">
                <Link
                  href={href}
                  className="group flex w-[86px] flex-col items-center gap-2 text-center sm:w-full"
                >
                  <span className="relative block h-[86px] w-[86px] overflow-hidden rounded-full ring-2 ring-white shadow-card transition duration-200 group-hover:ring-kcc-red sm:h-full sm:w-full sm:aspect-square">
                    <Image
                      src={category.image}
                      alt={`${category.name} category`}
                      fill
                      sizes="(min-width: 640px) 12vw, 96px"
                      quality={75}
                      className="object-cover transition duration-300 group-hover:scale-110"
                    />
                  </span>
                  <span className="text-[12px] font-semibold leading-tight text-stone-700 transition group-hover:text-kcc-red sm:text-[13px]">
                    {category.name}
                    {count !== undefined && (
                      <span className="block text-[10px] font-medium text-stone-400">
                        {count} items
                      </span>
                    )}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
