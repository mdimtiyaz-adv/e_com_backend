"use client";
import Link from "next/link";
import { Heart } from "lucide-react";
import { products } from "@/lib/data";
import { useStore } from "@/components/store-provider";
import { ProductCard } from "@/components/product-card";

export default function WishlistPage() { const { wishlist } = useStore(); const items = products.filter((product) => wishlist.includes(product.slug)); return <div className="page-wrap saved-page"><div className="page-intro centered"><p className="eyebrow">YOUR EDIT</p><h1>Wishlist</h1><p>Keep the pieces you’re thinking about close.</p></div>{items.length ? <div className="shop-grid">{items.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="empty-state"><div className="empty-icon"><Heart size={22} /></div><h2>Your wishlist is waiting.</h2><p>Save the pieces that make you pause, then come back when the time feels right.</p><Link href="/shop" className="button button-dark">Explore the collection</Link></div>}</div>; }
