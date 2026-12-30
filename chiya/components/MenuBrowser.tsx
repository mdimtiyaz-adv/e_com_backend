"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CATEGORIES, MENU_ITEMS } from "@/lib/data";
import ProductCard from "@/components/ProductCard";

export default function MenuBrowser() {
  const params = useSearchParams();
  const initial = params.get("cat") || "All Items";
  const [cat, setCat] = useState(
    (CATEGORIES as readonly string[]).includes(initial) ? initial : "All Items"
  );
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchCat = cat === "All Items" || item.category === cat;
      const matchQ = item.name.toLowerCase().includes(query.toLowerCase());
      return matchCat && matchQ;
    });
  }, [cat, query]);

  return (
    <>
      <div className="menu-controls">
        <div className="cat-pills">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              className={`cat-pill ${cat === c ? "active" : ""}`}
              onClick={() => setCat(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="search-box">
          <span>🔍</span>
          <input
            type="search"
            placeholder="Search menu…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search menu"
          />
        </div>
      </div>
      {filtered.length ? (
        <div className="product-grid">
          {filtered.map((item) => (
            <ProductCard key={item.slug} item={item} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <span className="big">🍃</span>
          <p>No items match your search. Try another category or keyword.</p>
        </div>
      )}
    </>
  );
}
