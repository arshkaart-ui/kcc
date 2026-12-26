import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/data/site";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="relative h-[440px] w-full sm:h-[500px] lg:h-[560px]">
        <Image
          src="/images/hero.jpg"
          alt="Tandoori chicken, curry and naan spread at Kindi Chicken Corner"
          fill
          priority
          sizes="100vw"
          quality={85}
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/20" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-center gap-3 px-5 pb-6 sm:px-6">
          <p className="font-script text-2xl text-kcc-yellow sm:text-3xl">{SITE.heroScript}</p>
          <h1 className="text-balance-title text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Kindi Chicken Corner
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-white/90 sm:text-base lg:text-lg">
            {SITE.tagline}
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            <Link
              href="/menu"
              className="rounded-full bg-kcc-red px-7 py-3 text-sm font-bold uppercase tracking-wide text-white shadow-lift transition hover:bg-kcc-red-dark sm:text-base"
            >
              Order now
            </Link>
            <Link
              href="/menu"
              className="rounded-full border-2 border-white/80 px-7 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-white hover:text-kcc-red sm:text-base"
            >
              View menu
            </Link>
          </div>
          <ul className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] font-semibold text-white/85 sm:text-sm">
            <li>🕒 Open daily {SITE.hours.label}</li>
            <li>📞 {SITE.phone.display}</li>
            <li>🛵 Delivery &amp; pickup</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
