import type { MetadataRoute } from "next";
import { MENU_ITEMS, JOURNAL_POSTS } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://brewandbloom.cafe";
  const staticPages = ["", "/menu", "/about", "/journal", "/visit", "/contact"].map(
    (p) => ({ url: `${base}${p}`, lastModified: new Date() })
  );
  const menuPages = MENU_ITEMS.map((i) => ({
    url: `${base}/menu/${i.slug}`,
    lastModified: new Date(),
  }));
  const journalPages = JOURNAL_POSTS.map((p) => ({
    url: `${base}/journal/${p.slug}`,
    lastModified: new Date(),
  }));
  return [...staticPages, ...menuPages, ...journalPages];
}
