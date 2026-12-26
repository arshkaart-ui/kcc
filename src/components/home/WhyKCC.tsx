import { WHY_KCC } from "@/data/menu";
import { SectionHeading } from "@/components/SectionHeading";

export function WhyKCC() {
  return (
    <section className="py-10 sm:py-14" aria-labelledby="why-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          title="Why KCC"
          subtitle="Three things the shop wants customers to know."
          script="Why people come back"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {WHY_KCC.map((point) => (
            <div
              key={point.title}
              className="rounded-kcc-lg border border-stone-100 bg-white p-5 shadow-card transition hover:-translate-y-1 hover:shadow-lift"
            >
              <span className="text-3xl" aria-hidden>
                {point.icon}
              </span>
              <h3 className="mt-3 text-base font-bold text-stone-900">{point.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-stone-500">{point.text}</p>
            </div>
          ))}
        </div>

        <p className="mt-3 rounded-kcc bg-kcc-yellow/25 px-3 py-2 text-[11px] font-semibold text-stone-700">
          ✏️ Placeholder text — replace the three points above in{" "}
          <code className="font-mono">src/data/menu.ts → WHY_KCC</code> with the shop&apos;s real
          points.
        </p>
      </div>
    </section>
  );
}
