import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import MenuExplorer from "@/components/MenuExplorer";
import ReservationBanner from "@/components/ReservationBanner";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Explore our seasonal wood-fired menu including starters, main courses, handmade pasta, desserts, craft beverages, and Chef's Specials. (Sample demonstration menu.)",
};

export default async function MenuPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const params = await searchParams;

  return (
    <>
      <PageHeader
        eyebrow="Seasonal Menu"
        title="Crafted over live embers."
        subtitle="Filter across courses and dietary preferences to explore our winter menu. Please note that all dishes and prices represent fictional demonstration content."
        image="/images/dish-ribeye.jpg"
        imageAlt="Wood-fired dry-aged ribeye steak"
      />

      <section className="section section-ivory">
        <div className="container">
          <MenuExplorer initialCategory={params.category} />
        </div>
      </section>

      <ReservationBanner
        eyebrow="Private & Hearth Dining"
        title="Ready to taste the season?"
        description="Book a table in our main dining room or inquire about our five-course winter tasting menu."
      />
    </>
  );
}
