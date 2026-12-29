"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { GALLERY_ITEMS, type GalleryItem } from "@/data/restaurant";
import styles from "./GalleryGrid.module.css";

type FilterCat = "All" | GalleryItem["category"];

const CATEGORIES: FilterCat[] = [
  "All",
  "Interior",
  "Cuisine",
  "Kitchen",
  "Dining Experience",
];

export default function GalleryGrid() {
  const [filter, setFilter] = useState<FilterCat>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const items = useMemo(
    () =>
      filter === "All"
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.category === filter),
    [filter]
  );

  const close = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + items.length) % items.length
    );
  }, [items.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % items.length
    );
  }, [items.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex, close, showPrev, showNext]);

  const activeItem = selectedIndex !== null ? items[selectedIndex] : null;

  return (
    <div>
      <div className={styles.filters} role="tablist" aria-label="Filter gallery">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={filter === cat}
            className={`${styles.filterBtn} ${filter === cat ? styles.filterActive : ""}`}
            onClick={() => {
              setFilter(cat);
              setSelectedIndex(null);
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className={styles.grid}>
        {items.map((item, idx) => {
          const isWide = filter === "All" && (idx === 0 || idx === 6);
          return (
            <button
              key={item.id}
              type="button"
              className={`${styles.tile} ${isWide ? styles.tileWide : ""}`}
              onClick={() => setSelectedIndex(idx)}
              aria-label={`View larger image: ${item.caption}`}
            >
              <img src={item.src} alt={item.alt} className={styles.tileImg} />
              <div className={styles.tileOverlay}>
                <span className={styles.zoomHint} aria-hidden="true">
                  <Maximize2 size={14} strokeWidth={1.6} />
                </span>
                <span className={styles.tileCat}>{item.category}</span>
                <span className={styles.tileCaption}>{item.caption}</span>
              </div>
            </button>
          );
        })}
      </div>

      {activeItem && selectedIndex !== null && (
        <div
          className={styles.lightbox}
          role="dialog"
          aria-modal="true"
          aria-label={`Image gallery viewer: ${activeItem.caption}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div className={styles.lightboxTop}>
            <span className={styles.counter}>
              {String(selectedIndex + 1).padStart(2, "0")} /{" "}
              {String(items.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              className={styles.iconBtn}
              onClick={close}
              aria-label="Close lightbox"
            >
              <X size={20} strokeWidth={1.7} aria-hidden="true" />
            </button>
          </div>

          <div className={styles.lightboxStage}>
            <button
              type="button"
              className={`${styles.iconBtn} ${styles.navPrev}`}
              onClick={showPrev}
              aria-label="Previous image"
            >
              <ChevronLeft size={22} strokeWidth={1.7} aria-hidden="true" />
            </button>
            <img
              src={activeItem.src}
              alt={activeItem.alt}
              className={styles.lightboxImg}
            />
            <button
              type="button"
              className={`${styles.iconBtn} ${styles.navNext}`}
              onClick={showNext}
              aria-label="Next image"
            >
              <ChevronRight size={22} strokeWidth={1.7} aria-hidden="true" />
            </button>
          </div>

          <div className={styles.lightboxMeta}>
            <div className={styles.lbCat}>{activeItem.category}</div>
            <div className={styles.lbCaption}>{activeItem.caption}</div>
          </div>
        </div>
      )}
    </div>
  );
}
