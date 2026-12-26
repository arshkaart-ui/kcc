import { REVIEWS, SITE } from "@/data/site";
import { SectionHeading } from "@/components/SectionHeading";

/**
 * Pinned review cards. The section stays hidden until real reviews are added:
 *  1. add reviews to REVIEWS in src/data/site.ts
 *  2. set SITE.flags.showReviews = true
 */
export function ReviewsSection() {
  if (!SITE.flags.showReviews || REVIEWS.length === 0) return null;

  const tilt = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2", "-rotate-1", "rotate-1"];

  return (
    <section className="bg-kcc-peach py-10 sm:py-14" aria-labelledby="reviews-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          title="What customers say"
          subtitle="Real notes from people who ordered at KCC."
          script="From our counter"
        />
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {REVIEWS.slice(0, 8).map((review, index) => (
            <li
              key={`${review.name}-${index}`}
              className={`relative rounded-kcc bg-white p-5 pt-6 shadow-card ${tilt[index % tilt.length]}`}
            >
              <span
                aria-hidden
                className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full bg-kcc-red shadow"
              />
              <p className="text-sm leading-relaxed text-stone-700">“{review.text}”</p>
              <p className="mt-3 text-sm font-bold text-stone-900">{review.name}</p>
              {review.area && <p className="text-[11px] text-stone-500">{review.area}</p>}
              {review.source && (
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-wide text-stone-400">
                  via {review.source}
                </p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}


