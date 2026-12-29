import type { Metadata } from "next";
import { Bebas_Neue, Cormorant_Garamond, Courgette, Inter } from "next/font/google";
import "./globals.css";
import { SITE_INFO } from "@/data/restaurant";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-bebas",
  display: "swap",
});

const courgette = Courgette({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-courgette",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://theemberhouse.example"),
  title: {
    default: "The Ember House | Wood-Fired Contemporary Restaurant",
    template: "%s | The Ember House",
  },
  description:
    "An upscale wood-fired contemporary restaurant combining seasonal cuisine, open-hearth cooking, warm hospitality, and an intimate candlelit atmosphere. (Demonstration website.)",
  keywords: [
    "The Ember House",
    "contemporary restaurant",
    "wood-fired dining",
    "fine dining",
    "tasting menu",
    "craft cocktails",
  ],
  openGraph: {
    type: "website",
    siteName: "The Ember House",
    title: "The Ember House | Wood-Fired Contemporary Restaurant",
    description:
      "Seasonal wood-fired cuisine, warm candlelight, and quiet hospitality in an intimate dining room. (Demonstration project.)",
    images: [
      {
        url: "/images/hero-dining.jpg",
        width: 1600,
        height: 900,
        alt: "The Ember House candlelit dining table and wood-fired hearth",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const restaurantJsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: `${SITE_INFO.name} (Demonstration Concept)`,
    description:
      "Fictional demonstration restaurant website showcasing wood-fired contemporary dining.",
    servesCuisine: ["Contemporary", "Wood-Fired", "Seasonal"],
    priceRange: "$$$",
    telephone: SITE_INFO.phone,
    email: SITE_INFO.email,
    image: "https://theemberhouse.example/images/hero-dining.jpg",
    address: {
      "@type": "PostalAddress",
      streetAddress: "418 Mercer Row (Demo Address)",
      addressLocality: "Portland",
      addressRegion: "OR",
      postalCode: "97209",
      addressCountry: "US",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Tuesday", "Wednesday", "Thursday"],
        opens: "17:00",
        closes: "22:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Friday", "Saturday"],
        opens: "17:00",
        closes: "23:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Sunday"],
        opens: "16:30",
        closes: "21:30",
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${courgette.variable} ${cormorant.variable} ${inter.variable}`}
    >
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <ScrollProgress />
        <AnnouncementBar />
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd) }}
        />
      </body>
    </html>
  );
}
