import { BESTSELLERS } from "@/data/menu";
import { SectionHeading } from "@/components/SectionHeading";
import { DishCard } from "@/components/DishCard";

export function Bestsellers() {
  return (
    <section className="py-10 sm:py-14" aria-labelledby="bestsellers-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          title="Our Bestsellers"
          subtitle="The six dishes people order the most — cooked fresh, priced from the full menu."
          script="Loved at the counter"
          href="/menu"
          linkLabel="See all dishes"
        />
        <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:grid-cols-3">
          {BESTSELLERS.map((item, index) => (
            <DishCard key={item.id} item={item} priority={index < 2} />
          ))}
        </div>
        <p className="mt-4 text-[11px] text-stone-400">
          Cards marked “sample photo” use a category reference image — individual dish photos are
          being added.
        </p>
      </div>
    </section>
  );
}
