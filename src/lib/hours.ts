import { SITE, SHOP_OPEN_DAYS } from "@/data/site";

export type ShopStatus = {
  open: boolean;
  /** e.g. "1:42 PM" */
  istTime: string;
  /** e.g. "Closes at 10:00 PM" */
  message: string;
  /** true once we have read the clock on the client */
  ready: boolean;
};

const IST_TIME_ZONE = SITE.hours.timezone;

/** Current time in IST, broken into parts that work on both server & client. */
function istParts(now: Date) {
  const fmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: IST_TIME_ZONE,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    weekday: "short",
  });
  const parts = fmt.formatToParts(now);
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value ?? "";

  const hour = Number(get("hour")) % 24;
  const minute = Number(get("minute"));
  const weekday = get("weekday");

  const dayIndex: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };

  return { hour, minute, weekday, day: dayIndex[weekday] ?? 0 };
}

export function formatIstTime(hour: number, minute: number) {
  const h12 = hour % 12 === 0 ? 12 : hour % 12;
  const suffix = hour < 12 ? "AM" : "PM";
  return `${h12}:${String(minute).padStart(2, "0")} ${suffix}`;
}

export function formatHour(hour: number) {
  const h12 = hour % 12 === 0 ? 12 : hour % 12;
  const suffix = hour < 12 ? "AM" : "PM";
  return `${h12}:00 ${suffix}`;
}

/** Pure function — safe to call on the server or the client. */
export function getShopStatus(now: Date = new Date()): ShopStatus {
  const { hour, minute, day } = istParts(now);
  const minutesOfDay = hour * 60 + minute;
  const opensAt = SITE.hours.open * 60;
  const closesAt = SITE.hours.close * 60;
  const openToday = SHOP_OPEN_DAYS.includes(day);
  const open = openToday && minutesOfDay >= opensAt && minutesOfDay < closesAt;

  return {
    open,
    istTime: formatIstTime(hour, minute),
    message: open
      ? `Open now · closes ${formatHour(SITE.hours.close)}`
      : `Closed now · opens ${formatHour(SITE.hours.open)}`,
    ready: true,
  };
}

/** Ordering is allowed only inside the opening window. */
export function canOrderNow(now: Date = new Date()) {
  return getShopStatus(now).open;
}
