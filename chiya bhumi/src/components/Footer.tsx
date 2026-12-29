import Link from "next/link";
import { Flame, Instagram, Facebook, Share2 } from "lucide-react";
import { SITE_INFO } from "@/data/restaurant";
import styles from "./Footer.module.css";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "Our Story" },
  { href: "/menu", label: "Menu" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reservations", label: "Reservations" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.topGrid}>
          <div className={styles.brandCol}>
            <Link href="/" className={styles.brandTitle}>
              <Flame size={22} strokeWidth={1.6} className={styles.brandIcon} aria-hidden="true" />
              <span>{SITE_INFO.name}</span>
            </Link>
            <p className={styles.brandDesc}>
              Contemporary wood-fired cuisine crafted over white-oak embers,
              celebrating regional harvests, quiet architecture, and unhurried
              evening hospitality.
            </p>
            <div className={styles.socialRow} aria-label="Social media links">
              <a
                href={SITE_INFO.socials[0].href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label="Instagram (demo link)"
              >
                <Instagram size={16} strokeWidth={1.6} aria-hidden="true" />
              </a>
              <a
                href={SITE_INFO.socials[1].href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label="Facebook (demo link)"
              >
                <Facebook size={16} strokeWidth={1.6} aria-hidden="true" />
              </a>
              <a
                href={SITE_INFO.socials[2].href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label="Share on social media (demo link)"
              >
                <Share2 size={16} strokeWidth={1.6} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <h2 className={styles.colHeading}>Navigation</h2>
            <ul className={styles.linkList}>
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={styles.footerLink}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={styles.colHeading}>Dining Hours</h2>
            <div>
              {SITE_INFO.hours.map((entry) => (
                <div key={entry.days} className={styles.hoursItem}>
                  <span className={styles.hoursDays}>{entry.days}</span>
                  <span>{entry.time}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className={styles.colHeading}>Visit &amp; Contact</h2>
            <p className={styles.contactItem}>
              {SITE_INFO.address.street}
              <br />
              {SITE_INFO.address.city}
              <br />
              {SITE_INFO.address.country}
            </p>
            <p className={styles.contactItem}>
              <a href={`tel:${SITE_INFO.phone}`} className={styles.contactLink}>
                {SITE_INFO.phone}
              </a>
            </p>
            <p className={styles.contactItem}>
              <a href={`mailto:${SITE_INFO.email}`} className={styles.contactLink}>
                {SITE_INFO.email}
              </a>
            </p>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <p>© {new Date().getFullYear()} {SITE_INFO.name}. All rights reserved.</p>
          <p className={styles.demoBanner}>{SITE_INFO.demoNotice}</p>
        </div>
      </div>
    </footer>
  );
}
