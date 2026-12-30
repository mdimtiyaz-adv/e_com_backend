import Link from "next/link";
import { ADDRESS, HOURS } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <Link href="/" className="logo">
            <span className="logo-mark">✿</span>
            Brew <em>&amp;</em> Bloom
          </Link>
          <p>
            Good coffee, great food and better moments — a neighborhood cafe
            for slow mornings and good conversations.
          </p>
        </div>
        <div>
          <h4>EXPLORE</h4>
          <Link href="/menu">Menu</Link>
          <Link href="/about">Our Story</Link>
          <Link href="/journal">Journal</Link>
          <Link href="/visit">Visit Us</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div>
          <h4>MENU</h4>
          <Link href="/menu?cat=Hot%20Coffee">Hot Coffee</Link>
          <Link href="/menu?cat=Cold%20Coffee">Cold Coffee</Link>
          <Link href="/menu?cat=Breakfast">Breakfast</Link>
          <Link href="/menu?cat=Sandwiches">Sandwiches</Link>
          <Link href="/menu?cat=Bakery%20%26%20Desserts">Bakery &amp; Desserts</Link>
        </div>
        <div>
          <h4>VISIT US</h4>
          <p>
            {ADDRESS.street}
            <br />
            {ADDRESS.city}
          </p>
          <p style={{ marginTop: "0.8rem" }}>
            {HOURS.map(([d, t]) => (
              <span key={d} style={{ display: "block" }}>
                {d}: {t}
              </span>
            ))}
          </p>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Brew &amp; Bloom. All rights reserved.</span>
        <span>Made with care in the Arts District.</span>
      </div>
    </footer>
  );
}
