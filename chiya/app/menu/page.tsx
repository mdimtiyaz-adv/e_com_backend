import { Suspense } from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import MenuBrowser from "@/components/MenuBrowser";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Browse the full Brew & Bloom menu — coffee, cold drinks, breakfast, sandwiches and bakery.",
};

export default function MenuPage() {
  return (
    <>
      <Navbar />
      <main>
        <div className="page-hero">
          <Reveal>
            <h1>OUR MENU</h1>
            <p>
              Everything on the menu is made to order — filter by category or
              search for your craving.
            </p>
          </Reveal>
        </div>
        <section>
          <Suspense fallback={<div className="empty-state">Loading menu…</div>}>
            <MenuBrowser />
          </Suspense>
        </section>
      </main>
      <Footer />
    </>
  );
}
