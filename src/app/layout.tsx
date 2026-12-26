import type { Metadata, Viewport } from "next";
import { Pacifico, Poppins } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import { CartProvider } from "@/components/cart/CartProvider";
import { Header } from "@/components/Header";
import { CartDrawer } from "@/components/CartDrawer";
import { CartToast } from "@/components/CartToast";
import { FloatingActions } from "@/components/FloatingActions";
import { Footer } from "@/components/Footer";
import { SITE, isPlaceholder } from "@/data/site";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-poppins",
});

const pacifico = Pacifico({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-pacifico",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  title: SITE.seo.title,
  description: SITE.seo.description,
  keywords: [...SITE.seo.keywords],
  applicationName: SITE.shortName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: SITE.seo.title,
    description: SITE.seo.description,
    images: [{ url: "/images/hero.jpg", width: 1200, height: 630, alt: SITE.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.seo.title,
    description: SITE.seo.description,
    images: ["/images/hero.jpg"],
  },
  icons: { icon: "/images/logo.png", apple: "/images/logo.png" },
  robots: { index: true, follow: true },
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
};

export const viewport: Viewport = {
  themeColor: "#E8141C",
  width: "device-width",
  initialScale: 1,
};

const restaurantSchema = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: SITE.name,
  alternateName: SITE.shortName,
  description: SITE.seo.description,
  servesCuisine: ["Indian", "Tandoori", "Chicken", "Fish", "Vegetarian"],
  priceRange: "₹₹",
  telephone: SITE.phone.dial,
  url: siteUrl,
  image: siteUrl ? `${siteUrl}/images/logo.png` : undefined,
  hasMenu: siteUrl ? `${siteUrl}/menu` : undefined,
  acceptsReservations: "False",
  currenciesAccepted: "INR",
  paymentAccepted: "Cash, UPI on delivery",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "10:00",
      closes: "22:00",
    },
  ],
  // Address is only published once it has been filled in (no invented address).
  ...(isPlaceholder(SITE.address)
    ? {}
    : {
        address: {
          "@type": "PostalAddress",
          streetAddress: SITE.address,
          addressCountry: "IN",
        },
      }),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${pacifico.variable}`}>
      <body className="bg-kcc-cream text-stone-900 antialiased">
        <CartProvider>
          <Header />
          {children}
          <Footer />
          <CartDrawer />
          <CartToast />
          <FloatingActions />
        </CartProvider>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema) }}
        />
      </body>
    </html>
  );
}
