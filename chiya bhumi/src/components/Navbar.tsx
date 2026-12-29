"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Flame, Menu, X } from "lucide-react";
import { SITE_INFO } from "@/data/restaurant";
import Button from "./Button";
import styles from "./Navbar.module.css";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "Our Story" },
  { href: "/menu", label: "Menu" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reservations", label: "Reservations" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openedPath, setOpenedPath] = useState<string | null>(null);
  const mobileOpen = openedPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenedPath(null);
    };
    if (mobileOpen) window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}
      >
        <div className={`container ${styles.inner}`}>
          <Link href="/" className={styles.brand} aria-label="The Ember House Home">
            <span className={styles.brandMark} aria-hidden="true">
              <Flame size={17} strokeWidth={1.6} />
            </span>
            <span className={styles.brandText}>
              <span className={styles.brandName}>The Ember House</span>
              <span className={styles.brandSub}>Wood-Fired Dining</span>
            </span>
          </Link>

          <nav className={styles.desktopNav} aria-label="Primary navigation">
            <ul className={styles.navList}>
              {NAV_LINKS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`${styles.navLink} ${isActive ? styles.navLinkActive : ""}`}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <Button
              href="/reservations"
              variant="primary"
              size="sm"
            >
              Book a Table
            </Button>
          </nav>

          <button
            type="button"
            className={styles.menuToggle}
            onClick={() => setOpenedPath(pathname)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            <Menu size={20} strokeWidth={1.7} aria-hidden="true" />
          </button>
        </div>
      </header>

      <div
        id="mobile-navigation"
        className={`${styles.mobileOverlay} ${mobileOpen ? styles.mobileOverlayOpen : ""}`}
        aria-hidden={!mobileOpen}
      >
        <div className={styles.mobileHeader}>
          <Link
            href="/"
            className={styles.brand}
            onClick={() => setOpenedPath(null)}
            tabIndex={mobileOpen ? 0 : -1}
          >
            <span className={styles.brandMark} aria-hidden="true">
              <Flame size={17} strokeWidth={1.6} />
            </span>
            <span className={styles.brandText}>
              <span className={styles.brandName}>The Ember House</span>
              <span className={styles.brandSub}>Wood-Fired Dining</span>
            </span>
          </Link>
          <button
            type="button"
            className={styles.menuToggle}
            onClick={() => setOpenedPath(null)}
            aria-label="Close navigation menu"
            tabIndex={mobileOpen ? 0 : -1}
          >
            <X size={20} strokeWidth={1.7} aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile navigation">
          <ul className={styles.mobileNavList}>
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`${styles.mobileNavLink} ${isActive ? styles.mobileNavLinkActive : ""}`}
                    onClick={() => setOpenedPath(null)}
                    aria-current={isActive ? "page" : undefined}
                    tabIndex={mobileOpen ? 0 : -1}
                  >
                    <span>{item.label}</span>
                    <ArrowRight size={20} strokeWidth={1.4} aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className={styles.mobileMeta}>
          <Button
            href="/reservations"
            variant="primary"
            fullWidth
            onClick={() => setOpenedPath(null)}
          >
            Reserve a Table
          </Button>
          <div className={styles.mobileInfo}>
            <p>{SITE_INFO.address.full}</p>
            <p>{SITE_INFO.phone}</p>
            <p style={{ marginTop: "0.5rem", fontSize: "0.75rem" }}>
              Demo hospitality concept · No live bookings
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
