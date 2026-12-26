/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  KCC MENU — SINGLE EDITABLE DATA FILE
 *  To change a price, edit the number in `price`. Nothing else needs to change:
 *  the menu page, homepage bestsellers, family feast totals, cart and WhatsApp
 *  message all read from this file.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type CategoryId =
  | "main-course"
  | "tandoori"
  | "paneer-tikka"
  | "fish"
  | "veg"
  | "egg"
  | "snacks"
  | "roti-naan";

export type Variant = {
  /** Shown on the selector pill: Half / Full / 250 g / 2 pcs / Per piece … */
  label: string;
  price: number;
};

export type MenuItem = {
  id: string;
  name: string;
  category: CategoryId;
  /** true = green dot, false = red dot (non-veg), egg = amber dot */
  veg: boolean;
  egg?: boolean;
  variants: Variant[];
  /** Small line under the price, e.g. "per piece" */
  unit?: string;
  /** Short honest description (no marketing claims) */
  description?: string;
  /** Optional dedicated photo. Falls back to the category photo. */
  image?: string;
  bestseller?: boolean;
};

export type Category = {
  id: CategoryId;
  name: string;
  short: string;
  blurb: string;
  /** Round photo used in the category circles + default for items */
  image: string;
};

/* ── price helpers ─────────────────────────────────────────────────────────── */
const hf = (half: number, full: number): Variant[] => [
  { label: "Half", price: half },
  { label: "Full", price: full },
];
const pcs = (two: number, four: number): Variant[] => [
  { label: "2 pcs", price: two },
  { label: "4 pcs", price: four },
];
const one = (label: string, price: number): Variant[] => [{ label, price }];

export const CATEGORIES: Category[] = [
  {
    id: "main-course",
    name: "Main Course",
    short: "Main Course",
    blurb: "Chicken, mutton and gravy dishes — Half or Full.",
    image: "/images/dish-chicken-curry.jpg",
  },
  {
    id: "tandoori",
    name: "Tandoori",
    short: "Tandoori",
    blurb: "Clay-oven chicken, tikka and legs, by piece or portion.",
    image: "/images/dish-tandoori.jpg",
  },
  {
    id: "paneer-tikka",
    name: "Paneer Tikka",
    short: "Paneer Tikka",
    blurb: "Paneer and mushroom tikka, grilled to order.",
    image: "/images/dish-paneer-tikka.jpg",
  },
  {
    id: "fish",
    name: "Fish",
    short: "Fish",
    blurb: "Fish fry by weight — 250 g, 500 g or 1 kg.",
    image: "/images/dish-fish.jpg",
  },
  {
    id: "veg",
    name: "Veg",
    short: "Veg",
    blurb: "Paneer curries, dal and salads — Half or Full.",
    image: "/images/dish-veg-curry.jpg",
  },
  {
    id: "egg",
    name: "Egg",
    short: "Egg",
    blurb: "Egg dishes made with 3 eggs each.",
    image: "/images/dish-egg.jpg",
  },
  {
    id: "roti-naan",
    name: "Roti & Naan",
    short: "Roti & Naan",
    blurb: "Roti and naan, priced per piece.",
    image: "/images/dish-naan.jpg",
  },
  {
    id: "snacks",
    name: "Snacks & Extras",
    short: "Snacks",
    blurb: "Peanut plates, masala paneer and butter gravy.",
    image: "/images/dish-snacks.jpg",
  },
];

export const MENU_ITEMS: MenuItem[] = [
  /* ── MAIN COURSE (Half / Full) ─────────────────────────────────────────── */
  {
    id: "kindi-chicken-spl",
    name: "Kindi Chicken Spl",
    category: "main-course",
    veg: false,
    variants: hf(400, 650),
    image: "/images/hero.jpg",
    bestseller: true,
    description: "The KCC house special chicken gravy — our most ordered dish.",
  },
  {
    id: "butter-chicken",
    name: "Butter Chicken",
    category: "main-course",
    veg: false,
    variants: hf(350, 600),
    image: "/images/dish-chicken-curry.jpg",
    bestseller: true,
    description: "Chicken in a creamy tomato-butter gravy.",
  },
  { id: "butter-chicken-boneless", name: "Butter Chicken Boneless", category: "main-course", veg: false, variants: hf(400, 650) },
  { id: "lemon-chicken", name: "Lemon Chicken", category: "main-course", veg: false, variants: hf(350, 600) },
  { id: "lemon-chicken-boneless", name: "Lemon Chicken Boneless", category: "main-course", veg: false, variants: hf(400, 650) },
  { id: "kadahi-chicken", name: "Kadahi Chicken", category: "main-course", veg: false, variants: hf(350, 600) },
  { id: "kadahi-chicken-boneless", name: "Kadahi Chicken Boneless", category: "main-course", veg: false, variants: hf(400, 650) },
  { id: "punjabi-chicken", name: "Punjabi Chicken", category: "main-course", veg: false, variants: hf(350, 600) },
  { id: "punjabi-chicken-boneless", name: "Punjabi Chicken Boneless", category: "main-course", veg: false, variants: hf(400, 650) },
  { id: "chilli-chicken", name: "Chilli Chicken", category: "main-course", veg: false, variants: hf(350, 600) },
  { id: "chilli-chicken-boneless", name: "Chilli Chicken Boneless", category: "main-course", veg: false, variants: hf(400, 650) },
  { id: "kali-mirch-chicken", name: "Kali Mirch Chicken", category: "main-course", veg: false, variants: hf(400, 650) },
  { id: "kali-mirch-chicken-boneless", name: "Kali Mirch Chicken Boneless", category: "main-course", veg: false, variants: hf(450, 700) },
  { id: "radda-chicken", name: "Radda Chicken", category: "main-course", veg: false, variants: hf(400, 650) },
  { id: "radda-chicken-boneless", name: "Radda Chicken Boneless", category: "main-course", veg: false, variants: hf(450, 700) },
  { id: "mutton", name: "Mutton", category: "main-course", veg: false, variants: hf(600, 1200) },
  { id: "mutton-boneless", name: "Mutton Boneless", category: "main-course", veg: false, variants: hf(700, 1300) },
  { id: "fry-chicken", name: "Fry Chicken", category: "main-course", veg: false, variants: hf(250, 420) },
  { id: "fry-chicken-boneless", name: "Fry Chicken Boneless", category: "main-course", veg: false, variants: hf(350, 600) },
  { id: "fry-leg", name: "Fry Leg", category: "main-course", veg: false, variants: pcs(100, 200), unit: "by piece count" },

  /* ── TANDOORI (Half / Full) ────────────────────────────────────────────── */
  {
    id: "tandoori-chicken",
    name: "Tandoori Chicken",
    category: "tandoori",
    veg: false,
    variants: hf(230, 400),
    image: "/images/dish-tandoori.jpg",
    bestseller: true,
    description: "Marinated chicken finished in the clay oven.",
  },
  { id: "chicken-tikka-malai", name: "Chicken Tikka Malai", category: "tandoori", veg: false, variants: hf(370, 580) },
  {
    id: "chicken-tikka",
    name: "Chicken Tikka",
    category: "tandoori",
    veg: false,
    variants: hf(330, 550),
    image: "/images/dish-tandoori.jpg",
    bestseller: true,
    description: "Boneless chicken tikka pieces on skewers.",
  },
  { id: "afghani-chicken", name: "Afghani Chicken", category: "tandoori", veg: false, variants: hf(370, 600) },
  { id: "afghani-tandoori-leg", name: "Afghani Tandoori Leg", category: "tandoori", veg: false, variants: pcs(150, 300), unit: "by piece count" },
  { id: "tandoori-leg", name: "Tandoori Leg", category: "tandoori", veg: false, variants: pcs(100, 200), unit: "by piece count" },
  { id: "fish-tikka", name: "Fish Tikka", category: "tandoori", veg: false, variants: hf(330, 580) },

  /* ── PANEER & MUSHROOM TIKKA (Half / Full) ─────────────────────────────── */
  {
    id: "paneer-tikka",
    name: "Paneer Tikka",
    category: "paneer-tikka",
    veg: true,
    variants: hf(240, 390),
    image: "/images/dish-paneer-tikka.jpg",
    description: "Paneer cubes with onion and capsicum on skewers.",
  },
  { id: "paneer-tikka-malai", name: "Paneer Tikka Malai", category: "paneer-tikka", veg: true, variants: hf(290, 520) },
  { id: "mushroom-tikka", name: "Mushroom Tikka", category: "paneer-tikka", veg: true, variants: hf(200, 370) },
  { id: "afghani-paneer-tikka", name: "Afghani Paneer Tikka", category: "paneer-tikka", veg: true, variants: hf(290, 520) },

  /* ── FISH (250 g / 500 g / 1 kg) ───────────────────────────────────────── */
  {
    id: "badsha-fish-fry",
    name: "Badsha Fish Fry",
    category: "fish",
    veg: false,
    variants: [
      { label: "250 g", price: 300 },
      { label: "500 g", price: 580 },
      { label: "1 kg", price: 1100 },
    ],
    image: "/images/dish-fish.jpg",
    bestseller: true,
    description: "Masala-coated fish fry — sold by weight.",
  },
  {
    id: "malli-fish-fry",
    name: "Malli Fish Fry",
    category: "fish",
    veg: false,
    variants: [
      { label: "250 g", price: 280 },
      { label: "500 g", price: 550 },
      { label: "1 kg", price: 1000 },
    ],
    unit: "sold by weight",
  },
  {
    id: "sangera-fish-fry",
    name: "Sangera Fish Fry",
    category: "fish",
    veg: false,
    variants: [
      { label: "250 g", price: 280 },
      { label: "500 g", price: 550 },
      { label: "1 kg", price: 1000 },
    ],
    unit: "sold by weight",
  },

  /* ── VEG (Half / Full) ─────────────────────────────────────────────────── */
  { id: "shahi-paneer", name: "Shahi Paneer", category: "veg", veg: true, variants: hf(230, 360) },
  { id: "kadahi-paneer", name: "Kadahi Paneer", category: "veg", veg: true, variants: hf(280, 400) },
  { id: "paneer-bhurji", name: "Paneer Bhurji", category: "veg", veg: true, variants: hf(200, 300) },
  { id: "chilli-paneer", name: "Chilli Paneer", category: "veg", veg: true, variants: hf(300, 530) },
  {
    id: "paneer-butter-masala",
    name: "Paneer Butter Masala",
    category: "veg",
    veg: true,
    variants: hf(300, 430),
    image: "/images/dish-veg-curry.jpg",
    bestseller: true,
    description: "Paneer in a mild, creamy tomato-butter gravy.",
  },
  { id: "dal-makhni", name: "Dal Makhni", category: "veg", veg: true, variants: hf(150, 250) },
  { id: "dal-fry", name: "Dal Fry", category: "veg", veg: true, variants: hf(130, 200) },
  { id: "salad", name: "Salad", category: "veg", veg: true, variants: hf(50, 80) },
  { id: "cream-salad", name: "Cream Salad", category: "veg", veg: true, variants: one("One size", 100) },

  /* ── EGG (3 eggs each) ─────────────────────────────────────────────────── */
  { id: "egg-bhurji", name: "Egg Bhurji", category: "egg", veg: false, egg: true, variants: one("3 eggs", 100), image: "/images/dish-egg.jpg" },
  { id: "omelette", name: "Omelette", category: "egg", veg: false, egg: true, variants: one("3 eggs", 100) },
  { id: "bread-omelette", name: "Bread Omelette", category: "egg", veg: false, egg: true, variants: one("3 eggs", 100) },
  { id: "half-fry", name: "Half Fry", category: "egg", veg: false, egg: true, variants: one("3 eggs", 100) },

  /* ── SNACKS & EXTRAS ───────────────────────────────────────────────────── */
  { id: "peanut", name: "Peanut", category: "snacks", veg: true, variants: one("1 plate", 50), unit: "per plate", image: "/images/dish-snacks.jpg" },
  { id: "peanut-masala", name: "Peanut Masala", category: "snacks", veg: true, variants: one("1 plate", 90), unit: "per plate" },
  { id: "masala-paneer", name: "Masala Paneer", category: "snacks", veg: true, variants: one("1 plate", 100), unit: "per plate" },
  { id: "butter-gravy", name: "Butter Gravy", category: "snacks", veg: true, variants: hf(100, 150) },

  /* ── ROTI & NAAN (per piece) ───────────────────────────────────────────── */
  { id: "plain-roti", name: "Plain Roti", category: "roti-naan", veg: true, variants: one("Per piece", 14), unit: "per piece", image: "/images/dish-naan.jpg" },
  { id: "butter-roti", name: "Butter Roti", category: "roti-naan", veg: true, variants: one("Per piece", 20), unit: "per piece" },
  { id: "dhania-roti", name: "Dhania Roti", category: "roti-naan", veg: true, variants: one("Per piece", 25), unit: "per piece" },
  { id: "dhania-butter-roti", name: "Dhania Butter Roti", category: "roti-naan", veg: true, variants: one("Per piece", 30), unit: "per piece" },
  { id: "cream-roti", name: "Cream Roti", category: "roti-naan", veg: true, variants: one("Per piece", 35), unit: "per piece" },
  { id: "missi-roti", name: "Missi Roti", category: "roti-naan", veg: true, variants: one("Per piece", 35), unit: "per piece" },
  { id: "naan", name: "Naan", category: "roti-naan", veg: true, variants: one("Per piece", 35), unit: "per piece" },
  { id: "butter-naan", name: "Butter Naan", category: "roti-naan", veg: true, variants: one("Per piece", 45), unit: "per piece" },
  { id: "cream-naan", name: "Cream Naan", category: "roti-naan", veg: true, variants: one("Per piece", 60), unit: "per piece" },
  { id: "garlic-naan", name: "Garlic Naan", category: "roti-naan", veg: true, variants: one("Per piece", 70), unit: "per piece" },
  { id: "stuffed-naan", name: "Stuffed Naan", category: "roti-naan", veg: true, variants: one("Per piece", 80), unit: "per piece" },
];

/* ── lookups ───────────────────────────────────────────────────────────────── */
export const ITEM_MAP: Record<string, MenuItem> = Object.fromEntries(
  MENU_ITEMS.map((item) => [item.id, item]),
);

export function getItem(id: string): MenuItem | undefined {
  return ITEM_MAP[id];
}

export function itemsByCategory(id: CategoryId) {
  return MENU_ITEMS.filter((item) => item.category === id);
}

export function countByCategory(id: CategoryId) {
  return itemsByCategory(id).length;
}

export function categoryImage(id: CategoryId) {
  return CATEGORIES.find((c) => c.id === id)?.image ?? "/images/hero.jpg";
}

export function formatINR(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

/* ── homepage picks ────────────────────────────────────────────────────────── */
export const BESTSELLER_IDS = [
  "kindi-chicken-spl",
  "butter-chicken",
  "tandoori-chicken",
  "chicken-tikka",
  "badsha-fish-fry",
  "paneer-butter-masala",
] as const;

export const BESTSELLERS: MenuItem[] = BESTSELLER_IDS.map((id) => ITEM_MAP[id]).filter(
  Boolean,
) as MenuItem[];

/* ── Family Feast (green block) — built from real menu prices ──────────────── */
export type FeastLine = { id: string; variant: number; qty: number };
export type Feast = {
  id: string;
  title: string;
  serves: string;
  note?: string;
  lines: FeastLine[];
};

export function feastTotal(lines: FeastLine[]) {
  return lines.reduce((sum, line) => {
    const item = ITEM_MAP[line.id];
    if (!item) return sum;
    const variant = item.variants[line.variant] ?? item.variants[0];
    return sum + variant.price * line.qty;
  }, 0);
}

export const FAMILY_FEASTS: Feast[] = [
  {
    id: "feast-two",
    title: "Feast for Two",
    serves: "Serves 2",
    lines: [
      { id: "butter-chicken", variant: 1, qty: 1 },
      { id: "butter-naan", variant: 0, qty: 4 },
    ],
  },
  {
    id: "feast-family",
    title: "KCC Family Feast",
    serves: "Serves 4–5",
    note: "Most ordered combination",
    lines: [
      { id: "kindi-chicken-spl", variant: 1, qty: 1 },
      { id: "tandoori-chicken", variant: 1, qty: 1 },
      { id: "dal-makhni", variant: 1, qty: 1 },
      { id: "butter-naan", variant: 0, qty: 6 },
    ],
  },
  {
    id: "feast-veg",
    title: "Pure Veg Feast",
    serves: "Serves 3–4",
    lines: [
      { id: "paneer-butter-masala", variant: 1, qty: 1 },
      { id: "dal-makhni", variant: 1, qty: 1 },
      { id: "cream-salad", variant: 0, qty: 1 },
      { id: "garlic-naan", variant: 0, qty: 6 },
    ],
  },
  {
    id: "feast-fish",
    title: "Fish & Tikka Night",
    serves: "Serves 3–4",
    lines: [
      { id: "badsha-fish-fry", variant: 1, qty: 1 },
      { id: "chicken-tikka", variant: 1, qty: 1 },
      { id: "paneer-tikka", variant: 1, qty: 1 },
      { id: "plain-roti", variant: 0, qty: 4 },
    ],
  },
];

/** "Why KCC" points — TODO: replace with the shop's real differentiators. */
export const WHY_KCC = [
  {
    icon: "🔥",
    title: "[ADD REAL POINT — e.g. Cooked fresh to order]",
    text: "[ADD ONE LINE OF DETAIL]",
  },
  {
    icon: "🧅",
    title: "[ADD REAL POINT — e.g. Daily fresh masala & stock]",
    text: "[ADD ONE LINE OF DETAIL]",
  },
  {
    icon: "🛵",
    title: "[ADD REAL POINT — e.g. Local delivery in your area]",
    text: "[ADD ONE LINE OF DETAIL]",
  },
];
