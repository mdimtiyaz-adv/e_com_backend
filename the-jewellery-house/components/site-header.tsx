"use client";

import Link from "next/link";
import { useState } from "react";
import { Heart, Menu, Search, ShoppingBag, X, ArrowUpRight } from "lucide-react";
import { useStore } from "@/components/store-provider";
import { products } from "@/lib/data";
import { formatPrice } from "@/lib/utils";

export function SiteHeader() {
  const { cartCount, wishlistCount } = useStore();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const matches = query.trim() ? products.filter((product) => `${product.name} ${product.category}`.toLowerCase().includes(query.toLowerCase())).slice(0, 5) : [];

  return <>
    <div className="announcement">Complimentary shipping on orders over $150 <span>·</span> Complimentary gift wrapping always</div>
    <header className="site-header">
      <div className="header-inner">
        <button className="icon-button mobile-only" aria-label="Open menu" onClick={() => setOpen(true)}><Menu size={19} /></button>
        <Link href="/" className="wordmark" onClick={() => setOpen(false)}>AURELIA <span>JEWELS</span></Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          <Link href="/shop">Shop</Link><Link href="/collections/everyday-elegance">Collections</Link><Link href="/about">Our Story</Link><Link href="/craftsmanship">Craftsmanship</Link>
        </nav>
        <div className="header-actions">
          <button className="icon-button" aria-label="Search" onClick={() => setSearchOpen(true)}><Search size={18} /></button>
          <Link className="icon-button with-count" href="/wishlist" aria-label={`Wishlist, ${wishlistCount} items`}><Heart size={18} />{wishlistCount > 0 && <b>{wishlistCount}</b>}</Link>
          <Link className="icon-button with-count" href="/cart" aria-label={`Shopping bag, ${cartCount} items`}><ShoppingBag size={18} />{cartCount > 0 && <b>{cartCount}</b>}</Link>
        </div>
      </div>
    </header>
    {open && <div className="mobile-menu" role="dialog" aria-label="Mobile navigation">
      <div className="mobile-menu-top"><Link href="/" className="wordmark">AURELIA <span>JEWELS</span></Link><button className="icon-button" aria-label="Close menu" onClick={() => setOpen(false)}><X size={20} /></button></div>
      <nav><Link href="/shop" onClick={() => setOpen(false)}>Shop <ArrowUpRight size={16} /></Link><Link href="/collections/everyday-elegance" onClick={() => setOpen(false)}>Collections <ArrowUpRight size={16} /></Link><Link href="/about" onClick={() => setOpen(false)}>Our Story <ArrowUpRight size={16} /></Link><Link href="/craftsmanship" onClick={() => setOpen(false)}>Craftsmanship <ArrowUpRight size={16} /></Link></nav>
      <p className="mobile-menu-note">Timeless beauty. Endless elegance.</p>
    </div>}
    {searchOpen && <div className="search-overlay" role="dialog" aria-label="Search Aurelia Jewels">
      <div className="search-panel"><div className="search-top"><span className="eyebrow">SEARCH AURELIA</span><button className="icon-button" onClick={() => { setSearchOpen(false); setQuery(""); }} aria-label="Close search"><X size={20} /></button></div>
        <input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search pieces, collections..." aria-label="Search products" />
        <div className="search-results">{query && matches.length === 0 && <p className="empty-copy">No pieces found. Try another search.</p>}{matches.map((product) => <Link href={`/products/${product.slug}`} key={product.id} onClick={() => setSearchOpen(false)}><span>{product.name}<small>{product.category}</small></span><span>{formatPrice(product.price)}</span></Link>)}</div>
        {!query && <p className="search-hint">Try “hoops”, “gold”, or “ring”.</p>}
      </div>
    </div>}
  </>;
}
