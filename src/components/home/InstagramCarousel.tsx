import { INSTAGRAM_POSTS, SITE, isPlaceholder } from "@/data/site";
import { SectionHeading } from "@/components/SectionHeading";

export function InstagramCarousel() {
  const linkIsSet = !isPlaceholder(SITE.instagram.url);
  const handle = SITE.instagram.handle;

  return (
    <section className="py-10 sm:py-14" aria-labelledby="insta-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          title="Trending on Instagram"
          subtitle={
            linkIsSet
              ? `Follow ${handle} for today's pots and fresh batches.`
              : "Photos from the shop will appear here once the Instagram link is added."
          }
          script="Fresh out of the kitchen"
        />

        <ul className="no-scrollbar -mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-3 sm:mx-0 sm:px-0">
          {INSTAGRAM_POSTS.map((post, index) => (
            <li
              key={`${post.caption}-${index}`}
              className="shrink-0 snap-start"
            >
              <div className="group w-[220px] sm:w-[260px]">
                <div className="relative aspect-square overflow-hidden rounded-kcc-lg bg-gradient-to-br from-kcc-red-soft via-kcc-peach to-kcc-yellow/40 shadow-card ring-1 ring-stone-100">
                  {post.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={post.image}
                      alt={post.caption}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center">
                      <span className="text-3xl" aria-hidden>
                        📷
                      </span>
                      <p className="text-[11px] font-bold uppercase tracking-wide text-kcc-red">
                        Instagram photo placeholder
                      </p>
                      <p className="text-[11px] leading-snug text-stone-500">{post.caption}</p>
                    </div>
                  )}
                </div>
                <p className="mt-2 line-clamp-1 px-1 text-xs font-semibold text-stone-600">
                  {post.caption}
                </p>
              </div>
            </li>
          ))}
        </ul>

        {linkIsSet ? (
          <a
            href={SITE.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-kcc-red to-kcc-red-dark px-5 py-2.5 text-sm font-bold text-white transition hover:brightness-95"
          >
            Follow {handle} on Instagram →
          </a>
        ) : (
          <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-dashed border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-500">
            Instagram link pending — add it in{" "}
            <code className="font-mono text-[11px]">src/data/site.ts → SITE.instagram.url</code>
          </p>
        )}
      </div>
    </section>
  );
}
