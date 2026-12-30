import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Brew & Bloom — Good Coffee. Great Food. Better Moments.",
    template: "%s | Brew & Bloom",
  },
  description:
    "Brew & Bloom is a contemporary specialty cafe serving freshly brewed coffee, delicious food and memorable moments. Visit us in the Arts District.",
  openGraph: {
    title: "Brew & Bloom — Good Coffee. Great Food. Better Moments.",
    description:
      "Freshly brewed coffee, delicious bites and little moments worth slowing down for.",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: "Brew & Bloom",
  description:
    "Contemporary specialty cafe serving coffee, breakfast, sandwiches and bakery.",
  servesCuisine: "Cafe",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "42 Bloom Street",
    addressLocality: "Portland",
    addressRegion: "OR",
    postalCode: "97209",
    addressCountry: "US",
  },
  telephone: "+1-555-010-0199",
  email: "hello@brewandbloom.cafe",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:00",
      closes: "20:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "08:00",
      closes: "21:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "08:00",
      closes: "18:00",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
