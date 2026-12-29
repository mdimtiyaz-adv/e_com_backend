import { ArrowDown } from "lucide-react";
import styles from "./ScrollBadge.module.css";

interface ScrollBadgeProps {
  href?: string;
}

export default function ScrollBadge({ href = "#philosophy" }: ScrollBadgeProps) {
  return (
    <a
      href={href}
      className={styles.badge}
      aria-label="Scroll down to explore our philosophy"
    >
      <svg
        viewBox="0 0 120 120"
        className={styles.ring}
        aria-hidden="true"
      >
        <defs>
          <path
            id="ember-scroll-circle"
            d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
          />
        </defs>
        <text
          fill="currentColor"
          fontSize="8.8"
          fontWeight="500"
          letterSpacing="2.4px"
        >
          <textPath href="#ember-scroll-circle" startOffset="0%">
            SCROLL TO EXPLORE • THE EMBER HOUSE •
          </textPath>
        </text>
      </svg>
      <ArrowDown size={18} strokeWidth={1.4} className={styles.arrow} aria-hidden="true" />
    </a>
  );
}
