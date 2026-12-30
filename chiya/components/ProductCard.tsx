import Link from "next/link";
import type { MenuItem } from "@/lib/data";

export default function ProductCard({ item }: { item: MenuItem }) {
  return (
    <article className="product-card">
      <div className="product-img">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.image} alt={item.name} />
        {item.badge && (
          <span className={`badge ${item.badge === "NEW" ? "badge-new" : "badge-pop"}`}>
            {item.badge}
          </span>
        )}
      </div>
      <div className="product-info">
        <div className="product-top">
          <h3>{item.name}</h3>
          <span className="product-price">${item.price.toFixed(2)}</span>
        </div>
        <p>{item.description}</p>
        <Link href={`/menu/${item.slug}`} className="product-link">
          View Details →
        </Link>
      </div>
    </article>
  );
}
