"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { Product } from "@/lib/data";

type CartItem = { product: Product; quantity: number; variant?: string };
type StoreContextValue = {
  cart: CartItem[];
  wishlist: string[];
  addToCart: (product: Product, quantity?: number, variant?: string) => void;
  updateQuantity: (slug: string, quantity: number) => void;
  removeFromCart: (slug: string) => void;
  toggleWishlist: (slug: string) => void;
  isWishlisted: (slug: string) => boolean;
  cartCount: number;
  wishlistCount: number;
};

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedCart = window.localStorage.getItem("aurelia-cart");
      const savedWishlist = window.localStorage.getItem("aurelia-wishlist");
      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
    } catch {
      // Local storage is optional; the store remains usable in private browsing.
    }
    setHydrated(true);
  }, []);

  useEffect(() => { if (hydrated) window.localStorage.setItem("aurelia-cart", JSON.stringify(cart)); }, [cart, hydrated]);
  useEffect(() => { if (hydrated) window.localStorage.setItem("aurelia-wishlist", JSON.stringify(wishlist)); }, [wishlist, hydrated]);

  const value = useMemo<StoreContextValue>(() => ({
    cart,
    wishlist,
    addToCart: (product, quantity = 1, variant) => setCart((current) => {
      const existing = current.find((item) => item.product.slug === product.slug && item.variant === variant);
      if (existing) return current.map((item) => item === existing ? { ...item, quantity: item.quantity + quantity } : item);
      return [...current, { product, quantity, variant }];
    }),
    updateQuantity: (slug, quantity) => setCart((current) => quantity < 1 ? current.filter((item) => item.product.slug !== slug) : current.map((item) => item.product.slug === slug ? { ...item, quantity } : item)),
    removeFromCart: (slug) => setCart((current) => current.filter((item) => item.product.slug !== slug)),
    toggleWishlist: (slug) => setWishlist((current) => current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug]),
    isWishlisted: (slug) => wishlist.includes(slug),
    cartCount: cart.reduce((sum, item) => sum + item.quantity, 0),
    wishlistCount: wishlist.length,
  }), [cart, wishlist]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used inside StoreProvider");
  return context;
}
