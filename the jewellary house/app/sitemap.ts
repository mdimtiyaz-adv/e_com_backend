import type { MetadataRoute } from "next";
import { products, collections } from "@/lib/data";
export default function sitemap(): MetadataRoute.Sitemap { const base = "https://aureliajewels.example"; return ["", "/shop", "/about", "/craftsmanship", "/contact", "/faq", "/wishlist", "/cart", "/checkout", ...collections.map((c) => `/collections/${c.slug}`), ...products.map((p) => `/products/${p.slug}`)].map((path) => ({ url: `${base}${path}`, lastModified: new Date() })); }
