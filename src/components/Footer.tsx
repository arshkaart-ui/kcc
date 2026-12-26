import Image from "next/image";
import Link from "next/link";
import { CATEGORIES } from "@/data/menu";
import { SITE, isPlaceholder } from "@/data/site";
import { telHref, whatsappHref } from "@/lib/order";

export function Footer() {
  const year = 2026;

  return (
    <footer className="bg-kcc-green-dark text-white" aria-labelledby="footer-title">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        {/* brand + contact */}
        <div>
          <div className="flex items-center gap-3">
            <Image
              src="/images/logo.png"
              alt="Kindi Chicken Corner logo"
              width={64}
              height={64}
              className="h-14 w-14 rounded-full bg-white object-contain p-1"
            />
            <div>
              <h2 id="footer-title" className="text-lg font-extrabold leading-tight">
                Kindi Chicken Corner
              </h2>
              <p className="text-[11px] font-semibold text-kcc-yellow">KCC · Tandoori &amp; Curries</p>
            </div>
          </div>
          <ul className="mt-4 space-y-2 text-sm text-white/85">
            <li>
              <a href={telHref()} className="font-bold text-white hover:text-kcc-yellow">
                📞 {SITE.phone.display}
              </a>
            </li>
            <li>
              <a
                href={whatsappHref("Hello Kindi Chicken Corner, I would like to place an order.")}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-white hover:text-kcc-yellow"
              >
                💬 WhatsApp {SITE.whatsapp.display}
                {!SITE.whatsapp.confirmed && (
                  <span className="ml-1 text-[10px] font-semibold uppercase text-kcc-yellow">
                    (confirm number)
                  </span>
                )}
              </a>
            </li>
            <li>🕒 {SITE.hours.label}</li>
          </ul>
        </div>

        {/* address + map */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-kcc-yellow">Find us</h3>
          <p className="mt-3 text-sm leading-relaxed text-white/85">
            {isPlaceholder(SITE.address) ? (
              <span className="rounded-kcc border border-dashed border-white/40 px-3 py-2 font-semibold">
                [ADD ADDRESS] — the shop address will be shown here.
              </span>
            ) : (
              SITE.address
            )}
          </p>

          <div className="mt-4 overflow-hidden rounded-kcc border border-white/20">
            {SITE.mapEmbedUrl ? (
              <iframe
                src={SITE.mapEmbedUrl}
                title="Kindi Chicken Corner location map"
                loading="lazy"
                className="h-40 w-full"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <a
                href={SITE.mapSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-40 flex-col items-center justify-center gap-2 bg-white/10 px-4 text-center text-xs font-semibold text-white/85 transition hover:bg-white/15"
              >
                <span className="text-2xl" aria-hidden>
                  📍
                </span>
                Map placeholder — add the Google Maps embed URL in{" "}
                <code className="font-mono">SITE.mapEmbedUrl</code>
                <span className="text-kcc-yellow underline">Open Google Maps search →</span>
              </a>
            )}
          </div>
        </div>

        {/* delivery info */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-kcc-yellow">
            Delivery &amp; timing
          </h3>
          <dl className="mt-3 space-y-2 text-sm text-white/85">
            <div>
              <dt className="font-semibold text-white">Timing</dt>
              <dd>{SITE.hours.label}, all 7 days</dd>
            </div>
            <div>
              <dt className="font-semibold text-white">Delivery area</dt>
              <dd>{SITE.delivery.areas}</dd>
            </div>
            <div>
              <dt className="font-semibold text-white">Delivery charge</dt>
              <dd>{SITE.delivery.charge}</dd>
            </div>
            <div>
              <dt className="font-semibold text-white">Minimum order</dt>
              <dd>{SITE.delivery.minimumOrder}</dd>
            </div>
          </dl>
          <p className="mt-3 text-[11px] text-white/60">
            Payment: cash or UPI on delivery — confirmed on WhatsApp when you order.
          </p>
        </div>

        {/* links + socials */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-kcc-yellow">Quick links</h3>
          <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1.5 text-sm text-white/85">
            <li>
              <Link href="/" className="hover:text-kcc-yellow">
                Home
              </Link>
            </li>
            <li>
              <Link href="/menu" className="hover:text-kcc-yellow">
                Full menu
              </Link>
            </li>
            {CATEGORIES.slice(0, 8).map((category) => (
              <li key={category.id}>
                <Link href={`/menu?category=${category.id}`} className="hover:text-kcc-yellow">
                  {category.short}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-wrap gap-2">
            <a
              href={telHref()}
              className="rounded-full bg-white/15 px-4 py-2 text-xs font-bold transition hover:bg-white/25"
            >
              📞 Call
            </a>
            <a
              href={whatsappHref("Hello Kindi Chicken Corner, I would like to place an order.")}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-white/15 px-4 py-2 text-xs font-bold transition hover:bg-white/25"
            >
              💬 WhatsApp
            </a>
            {!isPlaceholder(SITE.instagram.url) && (
              <a
                href={SITE.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white/15 px-4 py-2 text-xs font-bold transition hover:bg-white/25"
              >
                📷 Instagram
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-white/15 px-4 py-4 pb-28 text-center text-[11px] text-white/70 sm:px-6 lg:pb-4">
        © {year} Kindi Chicken Corner (KCC). Prices in INR and subject to change by the shop.
        Built for fast ordering — no account needed.
      </div>
    </footer>
  );
}
