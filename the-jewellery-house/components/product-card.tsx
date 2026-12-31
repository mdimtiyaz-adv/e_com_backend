"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Plus } from "lucide-react";
import { FALLBACK_PRODUCT_IMAGE, Product } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { useStore } from "@/components/store-provider";
import { useState } from "react";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const { toggleWishlist, isWishlisted, addToCart } = useStore();
  const [added, setAdded] = useState(false);
  const [imageSrc, setImageSrc] = useState(product.image);
  const wishlisted = isWishlisted(product.slug);
  const quickAdd = () => { addToCart(product); setAdded(true); window.setTimeout(() => setAdded(false), 1600); };
  return <article className="product-card">
    <div className="product-image-wrap"><Link href={`/products/${product.slug}`} className="product-image-link"><Image src={imageSrc} alt={product.name} fill sizes="(max-width: 700px) 50vw, (max-width: 1100px) 33vw, 25vw" priority={priority} onError={() => setImageSrc(FALLBACK_PRODUCT_IMAGE)} /></Link>{product.label && <span className="product-label">{product.label}</span>}<button className={`wishlist-button ${wishlisted ? "active" : ""}`} aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`} onClick={() => toggleWishlist(product.slug)}><Heart size={17} fill={wishlisted ? "currentColor" : "none"} /></button><button className="quick-add" onClick={quickAdd}><Plus size={15} /> {added ? "Added" : "Add to bag"}</button></div>
    <div className="product-meta"><div><Link href={`/products/${product.slug}`} className="product-name">{product.name}</Link><p className="product-category">{product.category}</p></div><span className="product-price">{formatPrice(product.price)}</span></div>
  </article>;
}
