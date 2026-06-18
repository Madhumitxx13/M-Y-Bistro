import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart-context";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = "https://mybistro.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "M&Y Bistro — French, Italian & American Fusion Fine Dining",
    template: "%s · M&Y Bistro",
  },
  description:
    "M&Y Bistro is a luxury fusion restaurant where French elegance meets Italian passion and American comfort. Handcrafted dishes, fresh ingredients, Michelin-inspired dining. Reserve your table today.",
  keywords: [
    "luxury restaurant",
    "fine dining",
    "French Italian American fusion",
    "Michelin restaurant",
    "fusion cuisine",
    "truffle risotto",
    "wagyu burger",
    "burrata pizza",
    "restaurant reservation",
    "M&Y Bistro",
  ],
  authors: [{ name: "M&Y Bistro" }],
  creator: "M&Y Bistro",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "M&Y Bistro",
    title: "M&Y Bistro — French, Italian & American Fusion Fine Dining",
    description:
      "Where French elegance meets Italian passion and American comfort. Luxury fusion dining crafted from the world's finest ingredients.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=1200",
        width: 1200,
        height: 630,
        alt: "M&Y Bistro luxury fine-dining table",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "M&Y Bistro — Luxury Fusion Fine Dining",
    description:
      "French elegance, Italian passion, American comfort. Reserve your table at M&Y Bistro.",
    images: [
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=1200",
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "M&Y Bistro",
  image:
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=1200",
  url: siteUrl,
  servesCuisine: ["French", "Italian", "American", "Fusion"],
  priceRange: "$$$",
  telephone: "+1-212-555-0142",
  address: {
    "@type": "PostalAddress",
    streetAddress: "142 Mediterranean Avenue",
    addressLocality: "New York",
    addressRegion: "NY",
    postalCode: "10001",
    addressCountry: "US",
  },
  openingHoursSpecification: {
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
    opens: "17:00",
    closes: "23:30",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "2400",
  },
  acceptsReservations: true,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
