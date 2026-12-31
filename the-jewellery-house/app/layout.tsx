import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { StoreProvider } from "@/components/store-provider";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Aurelia Jewels — Timeless Beauty", template: "%s | Aurelia Jewels" },
  description: "Modern heirlooms for every chapter. Discover Aurelia Jewels' considered collection of rings, necklaces, earrings and bracelets.",
  openGraph: { title: "Aurelia Jewels", description: "Timeless beauty. Endless elegance.", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${serif.variable} ${sans.variable}`}><StoreProvider><SiteHeader /><main>{children}</main><SiteFooter /></StoreProvider></body></html>;
}
