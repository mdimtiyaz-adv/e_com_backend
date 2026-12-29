"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";
import { SITE_INFO } from "@/data/restaurant";
import styles from "./AnnouncementBar.module.css";

export default function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className={styles.bar} role="region" aria-label="Seasonal announcement">
      <div className={styles.inner}>
        <span className={styles.dot} aria-hidden="true" />
        <span>{SITE_INFO.announcement}</span>
        <Link href="/menu?category=Chef's%20Specials" className={styles.link}>
          Explore Menu <ArrowUpRight size={12} aria-hidden="true" />
        </Link>
      </div>
      <button
        type="button"
        className={styles.close}
        onClick={() => setDismissed(true)}
        aria-label="Dismiss announcement"
      >
        <X size={14} aria-hidden="true" />
      </button>
    </div>
  );
}
