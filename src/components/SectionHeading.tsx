import Link from "next/link";

type Props = {
  title: string;
  subtitle?: string;
  script?: string;
  href?: string;
  linkLabel?: string;
  tone?: "light" | "dark";
};

export function SectionHeading({
  title,
  subtitle,
  script,
  href,
  linkLabel,
  tone = "light",
}: Props) {
  const dark = tone === "dark";
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        {script && (
          <p className={`font-script text-xl leading-tight ${dark ? "text-kcc-yellow" : "text-kcc-red"}`}>
            {script}
          </p>
        )}
        <h2
          className={`text-xl font-extrabold tracking-tight sm:text-2xl lg:text-3xl ${
            dark ? "text-white" : "text-stone-900"
          }`}
        >
          {title}
        </h2>
        {subtitle && (
          <p className={`mt-1 max-w-2xl text-sm ${dark ? "text-white/80" : "text-stone-500"}`}>
            {subtitle}
          </p>
        )}
      </div>
      {href && linkLabel && (
        <Link
          href={href}
          className={`rounded-full border px-4 py-2 text-xs font-bold transition sm:text-sm ${
            dark
              ? "border-white/40 text-white hover:bg-white hover:text-kcc-green"
              : "border-kcc-red text-kcc-red hover:bg-kcc-red hover:text-white"
          }`}
        >
          {linkLabel} →
        </Link>
      )}
    </div>
  );
}
