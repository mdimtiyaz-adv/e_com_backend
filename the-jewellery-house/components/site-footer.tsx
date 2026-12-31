import Link from "next/link";
import { ArrowUpRight, Instagram } from "lucide-react";

export function SiteFooter() {
  return <footer className="site-footer">
    <div className="footer-main">
      <div className="footer-brand"><Link href="/" className="wordmark light">AURELIA <span>JEWELS</span></Link><p>Modern heirlooms for every chapter. Designed with intention, worn with feeling.</p><Link href="/about" className="text-link light-link">Discover our story <ArrowUpRight size={14} /></Link></div>
      <div className="footer-column"><p className="footer-label">Explore</p><Link href="/shop">Shop all</Link><Link href="/collections/everyday-elegance">Collections</Link><Link href="/about">Our story</Link><Link href="/craftsmanship">Our craftsmanship</Link></div>
      <div className="footer-column"><p className="footer-label">Care</p><Link href="/faq">FAQ</Link><Link href="/contact">Contact</Link><Link href="/cart">Shipping & returns</Link><Link href="/wishlist">Wishlist</Link></div>
      <div className="footer-column footer-contact"><p className="footer-label">Say hello</p><a href="mailto:hello@aureliajewels.com">hello@aureliajewels.com</a><p>Mon–Fri, 9am–5pm EST</p><div className="socials"><a href="https://instagram.com" aria-label="Instagram"><Instagram size={17} /></a><a href="https://pinterest.com" aria-label="Pinterest">P</a></div></div>
    </div>
    <div className="footer-bottom"><span>© 2025 Aurelia Jewels</span><span>Designed for the beautifully considered.</span><span className="footer-legal"><Link href="/faq">Privacy</Link><Link href="/faq">Terms</Link></span></div>
  </footer>;
}
