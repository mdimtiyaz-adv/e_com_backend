import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import GalleryGrid from "@/components/GalleryGrid";
import ReservationBanner from "@/components/ReservationBanner";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Explore photography of The Ember House dining room, open wood-fired kitchen, seasonal dishes, craft cocktails, and evening hospitality.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Visual Journal"
        title="Moments in warm light."
        subtitle="Select any photograph to open the full-screen lightbox viewer. Navigate using arrow buttons or your keyboard."
        image="/images/wine-table.jpg"
        imageAlt="Evening table setup at The Ember House"
        centered
      />

      <section className="section section-ivory">
        <div className="container">
          <GalleryGrid />
        </div>
      </section>

      <ReservationBanner
        eyebrow="See It In Person"
        title="Every photograph begins with an evening."
        description="Reserve a demo table beside our white-oak hearth and candlelit dining room."
      />
    </>
  );
}
