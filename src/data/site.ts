/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  KINDI CHICKEN CORNER (KCC) — SITE / BUSINESS CONFIG
 *  This is the single place to edit business details.
 *  Anything wrapped in [SQUARE BRACKETS] is a clearly marked placeholder.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const SITE = {
  name: "Kindi Chicken Corner",
  shortName: "KCC",
  tagline: "Tandoori, curries, fish fry and naan — cooked fresh to order.",
  heroScript: "Fresh off the tandoor",

  phone: {
    display: "99159-73253",
    dial: "+919915973253", // tel: link
  },

  /**
   * TODO(confirm): WhatsApp number used for "Order on WhatsApp".
   * Currently the same mobile number as the shop phone. Replace `number`
   * (digits only, with country code, no + or spaces) once confirmed.
   */
  whatsapp: {
    number: "919915973253",
    display: "99159-73253",
    confirmed: false,
  },

  /** TODO(add): full street address of the shop. */
  address: "[ADD ADDRESS]",

  /**
   * TODO(add): paste the Google Maps embed URL (Share → Embed a map → copy the
   * src="..." value) to show the live map in the footer. Leave null to show a
   * marked map placeholder instead.
   */
  mapEmbedUrl: null as string | null,

  /** Google Maps search link — always works, updates automatically. */
  mapSearchUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Kindi Chicken Corner"),

  /** TODO(add): Instagram profile URL. */
  instagram: {
    url: "[ADD INSTAGRAM LINK]",
    handle: "@kindichickencorner",
  },

  hours: {
    open: 10, // 10 AM IST
    close: 22, // 10 PM IST
    label: "10 AM to 10 PM (IST)",
    timezone: "Asia/Kolkata",
  },

  /** TODO(add): delivery details. Shown in the footer + checkout help text. */
  delivery: {
    areas: "[ADD DELIVERY AREA]",
    charge: "[ADD DELIVERY CHARGE]",
    minimumOrder: "[ADD MINIMUM ORDER]",
  },

  /**
   * Reviews stay hidden until real customer reviews are added.
   * 1. Set showReviews to true.
   * 2. Fill the REVIEWS array below with real text (never invent reviews).
   */
  flags: { showReviews: false },

  /** Local SEO — edit freely. */
  seo: {
    title: "Kindi Chicken Corner (KCC) — Tandoori Chicken, Curries & Fish Fry | Order Online",
    description:
      "Order tandoori chicken, chicken curries, fish fry, paneer tikka and naan from Kindi Chicken Corner (KCC). Freshly cooked to order, 10 AM to 10 PM IST. Order on WhatsApp or call 99159-73253.",
    keywords: [
      "Kindi Chicken Corner",
      "KCC chicken corner",
      "tandoori chicken near me",
      "butter chicken",
      "fish fry",
      "paneer tikka",
      "chicken home delivery",
    ],
  },
} as const;

/**
 * Real customer reviews only. Left empty on purpose — the reviews section is
 * hidden while this array is empty.
 */
export const REVIEWS: {
  name: string;
  area?: string;
  text: string;
  source?: string;
}[] = [];

/**
 * Instagram carousel. Replace `image` with real photo paths (e.g.
 * "/images/insta-1.jpg" placed inside /public/images) once available.
 * Leave `image` null to show a marked placeholder tile.
 */
export const INSTAGRAM_POSTS: { image: string | null; caption: string }[] = [
  { image: null, caption: "Tandoori legs, straight off the grill" },
  { image: null, caption: "Butter chicken, creamy and mild" },
  { image: null, caption: "Badsha fish fry — 250 g / 500 g / 1 kg" },
  { image: null, caption: "Paneer tikka for the veg table" },
  { image: null, caption: "Naan basket, made to order" },
  { image: null, caption: "Family feast, packed hot" },
];

/** Small helper so placeholder values never leak into links / schema. */
export function isPlaceholder(value?: string | null): boolean {
  if (!value) return true;
  const v = value.trim();
  return v.length === 0 || v.startsWith("[") || v.startsWith("http://[");
}

export const SHOP_OPEN_DAYS = [1, 2, 3, 4, 5, 6, 0]; // open all 7 days
