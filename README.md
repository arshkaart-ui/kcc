# Kindi Chicken Corner (KCC) — Food Ordering Website

A fast, mobile-first food ordering site for **Kindi Chicken Corner (KCC)**.
Built with **Next.js (App Router) + Tailwind CSS**. No database, no login — the
whole menu lives in one editable data file and orders are placed on WhatsApp.

---

## 1. Run locally

```bash
npm install
npm run dev      # http://localhost:3000
```

Production:

```bash
npm run build
npm run start
```

---

## 2. Folder structure

```
src/
├── app/
│   ├── layout.tsx        # header/footer shell, fonts, SEO, Restaurant schema
│   ├── page.tsx          # homepage (sections in the required order)
│   ├── menu/page.tsx     # menu page (Suspense wrapper)
│   ├── robots.ts         # robots.txt
│   ├── globals.css       # design system (colours, fonts, shadows, radius)
│   └── icon.png          # favicon (generated from the rooster logo)
├── components/
│   ├── Header.tsx        # sticky red header: logo, search, status, call, cart
│   ├── CartDrawer.tsx    # slide-in cart + checkout + WhatsApp order
│   ├── CartToast.tsx     # "added to cart" toast
│   ├── DishCard.tsx      # photo, veg mark, variant selector, ADD → - qty +
│   ├── FloatingActions.tsx
│   ├── Footer.tsx
│   ├── ShopStatus.tsx    # Open/Closed pill + useShopStatus() hook
│   ├── SectionHeading.tsx
│   ├── VegMark.tsx
│   ├── cart/CartProvider.tsx   # cart state + localStorage persistence
│   ├── home/…            # Hero, CategoryCircles, Bestsellers, SpecialStrip,
│   │                     # FamilyFeast, WhyKCC, ReviewsSection, InstagramCarousel
│   └── menu/MenuBrowser.tsx
├── data/
│   ├── menu.ts           # ⭐ ALL menu items + prices + bestsellers + feasts
│   └── site.ts           # ⭐ phone, WhatsApp, timing, address, links, flags
└── lib/
    ├── hours.ts          # 10 AM – 10 PM IST open/closed logic
    └── order.ts          # WhatsApp message builder, tel: links

public/images/            # logo + food photos (replace freely)
```

---

## 3. Edit prices / menu items

Everything is in **`src/data/menu.ts`**.

* Change a price: edit the number, e.g. `hf(400, 650)` (Half, Full) or
  `{ label: "250 g", price: 300 }`.
* Add an item: append an object to `MENU_ITEMS` — `id`, `name`, `category`,
  `veg`, `variants`, and optionally `unit`, `description`, `image`, `bestseller`.
* Remove an item: delete the object. Bestsellers, Family Feast totals, cart and
  the WhatsApp message all read from this file, so nothing else needs editing.
* Category photos / blurbs: edit `CATEGORIES`.

### Family Feast block

`FAMILY_FEASTS` in the same file lists `lines` of `{ id, variant, qty }` where
`variant` is the index of the price option (Half = 0, Full = 1, fish 250 g = 0,
500 g = 1, 1 kg = 2). Totals are calculated from real menu prices.

### Homepage bestsellers

`BESTSELLER_IDS` (order matters) in `src/data/menu.ts`.

---

## 4. Placeholders you still need to fill in

All clearly marked with `[SQUARE BRACKETS]` in **`src/data/site.ts`**:

| What | Where |
| --- | --- |
| Shop address | `SITE.address` |
| Google Maps embed URL | `SITE.mapEmbedUrl` (Share → Embed a map → copy the `src` value) |
| Instagram profile link | `SITE.instagram.url` + `SITE.instagram.handle` |
| WhatsApp number (confirm) | `SITE.whatsapp.number` (digits only, with country code) |
| Delivery area / charge / minimum order | `SITE.delivery` |
| "Why KCC" three real points | `WHY_KCC` in `src/data/menu.ts` |
| Real customer reviews | `REVIEWS` in `src/data/site.ts`, then set `SITE.flags.showReviews = true` (the section stays hidden until both are done) |
| Instagram photos | `INSTAGRAM_POSTS` in `src/data/site.ts` (`image: "/images/insta-1.jpg"`) |
| Your domain for SEO/sitemap | `NEXT_PUBLIC_SITE_URL` env var |

Nothing is invented: the reviews section is hidden, the map shows a marked
placeholder, and cards that use a category reference photo carry a small
“sample photo” chip.

---

## 5. Photos

Drop new photos into `public/images/` and point the item at them:

```ts
{ id: "butter-chicken", name: "Butter Chicken", image: "/images/butter-chicken.jpg", … }
```

Any item without its own `image` falls back to its category photo and is
labelled as a sample. All images are lazy-loaded (except the hero, which is
priority for the first paint).

---

## 6. Ordering flow

1. Header search / category circles / menu page → dish cards.
2. Pick **Half / Full** (or 250 g / 500 g / 1 kg, or pcs) → price updates.
3. **ADD** becomes a **− qty +** stepper.
4. Cart (slide-in, survives refresh via `localStorage`) → **Proceed to checkout**.
5. Checkout asks name, phone, Delivery/Pickup, address, note and Cash/UPI.
6. **Order on WhatsApp** opens WhatsApp with the itemised order + totals filled
   in. Payment is cash or UPI on delivery.
7. Outside **10 AM – 10 PM IST** the header shows *Closed now*, a yellow banner
   appears and the WhatsApp order button is disabled.

---

## 7. Deploy

* **Vercel (recommended):** push the repo, import it, deploy. Add the env var
  `NEXT_PUBLIC_SITE_URL=https://your-domain.com` so canonical URLs, Open Graph,
  sitemap and schema use absolute links.
* **Any Node host:** `npm run build && npm run start` (Node 20+).
* No database or API keys are required.

---

## 8. Accessibility & performance

* Colour contrast checked: white on `#E8141C`/`#0B5D1E`, dark stone text on white.
* Keyboard focus rings, `aria-pressed` selectors, `aria-live` counters,
  `role="dialog"` cart, Escape to close.
* Poppins (UI) + Pacifico (hero accents only), self-hosted by `next/font`.
* Responsive grid: 3 columns on desktop, 2 on tablet, 1–2 on mobile.
* Restaurant JSON-LD schema, local SEO title/description, favicon from the logo.
