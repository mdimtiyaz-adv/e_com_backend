"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "Our Story" },
  { href: "/journal", label: "Journal" },
  { href: "/visit", label: "Visit Us" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <div className="announce">
        Freshly Brewed Happiness — <span>Visit Us Today!</span>
      </div>
      <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <Link href="/" className="logo">
          <span className="logo-mark">✿</span>
          Brew <em>&amp;</em> Bloom
        </Link>
        <nav>
          <ul className="nav-links">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={pathname === l.href ? "active" : ""}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link href="/visit" className="btn btn-primary btn-sm nav-cta">
          Book a Table
        </Link>
        <button
          className={`hamburger ${open ? "active" : ""}`}
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </header>
      <div className={`mobile-menu ${open ? "open" : ""}`}>
        {links.map((l) => (
          <Link key={l.href} href={l.href}>
            {l.label}
          </Link>
        ))}
        <Link href="/visit" className="cta" onClick={() => setOpen(false)}>
          Book a Table
        </Link>
      </div>
    </>
  );
}
