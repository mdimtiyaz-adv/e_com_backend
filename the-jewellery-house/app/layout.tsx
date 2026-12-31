import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { StoreProvider } from "@/components/store-provider";

export const metadata: Metadata = {
  title: { default: "Aurelia Jewels — Timeless Beauty", template: "%s | Aurelia Jewels" },
  description: "Modern heirlooms for every chapter. Discover Aurelia Jewels' considered collection of rings, necklaces, earrings and bracelets.",
  openGraph: { title: "Aurelia Jewels", description: "Timeless beauty. Endless elegance.", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><StoreProvider><SiteHeader /><main>{children}</main><SiteFooter /></StoreProvider></body></html>;
}
