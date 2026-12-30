"use client";

import { useState } from "react";

const photos = [
  { src: "/images/landing image-Photoroom.png", alt: "Cafe interior with warm lighting" },
  { src: "/images/coffee 1.jfif", alt: "Barista pouring latte art" },
  { src: "/images/chai 1.png", alt: "Chai being brewed on the stove" },
  { src: "/images/momo.png", alt: "Freshly plated snacks" },
  { src: "/images/chatpateeee.png", alt: "Colorful cafe dish" },
  { src: "/images/pakoooda.png", alt: "Pastries on display" },
  { src: "/images/chowmieen-Photoroom.png", alt: "Guests enjoying the cafe" },
  { src: "/images/leaf-Photoroom.png", alt: "Fresh ingredients and decor" },
];

export default function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <>
      <div className="gallery-grid">
        {photos.map((p, i) => (
          <button
            key={i}
            className={`gallery-item g${(i % 5) + 1}`}
            onClick={() => setActive(i)}
            aria-label={`View ${p.alt}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.src} alt={p.alt} loading="lazy" />
          </button>
        ))}
      </div>
      <div className={`lightbox ${active !== null ? "open" : ""}`} onClick={() => setActive(null)}>
        {active !== null && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photos[active].src} alt={photos[active].alt} />
        )}
        <button
          className="lightbox-close"
          onClick={() => setActive(null)}
          aria-label="Close"
        >
          ✕
        </button>
      </div>
    </>
  );
}
