type VegMarkProps = { veg: boolean; egg?: boolean; className?: string };

/** Standard Indian veg / non-veg / egg square mark. */
export function VegMark({ veg, egg, className = "" }: VegMarkProps) {
  const color = veg ? "#0B5D1E" : egg ? "#B45309" : "#E8141C";
  const label = veg ? "Vegetarian" : egg ? "Contains egg" : "Non-vegetarian";
  return (
    <span
      role="img"
      aria-label={label}
      title={label}
      className={`inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[4px] border-[1.5px] bg-white ${className}`}
      style={{ borderColor: color }}
    >
      <span
        className="block h-[7px] w-[7px] rounded-full"
        style={{ backgroundColor: color }}
      />
    </span>
  );
}
