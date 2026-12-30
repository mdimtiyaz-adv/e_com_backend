import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import ProductCard from "@/components/ProductCard";
import { MENU_ITEMS } from "@/lib/data";

export function generateStaticParams() {
  return MENU_ITEMS.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = MENU_ITEMS.find((i) => i.slug === slug);
  if (!item) return { title: "Not found" };
  return {
    title: item.name,
    description: item.description,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = MENU_ITEMS.find((i) => i.slug === slug);
  if (!item) notFound();

  const related = MENU_ITEMS.filter(
    (i) => i.category === item.category && i.slug !== item.slug
  ).slice(0, 3);

  return (
    <>
      <Navbar />
      <main>
        <section>
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <Reveal>
              <Link href="/menu" className="back-link">
                ← Back to Menu
              </Link>
            </Reveal>
            <div className="product-detail">
              <Reveal>
                <div className="product-detail-img">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt={item.name} />
                </div>
              </Reveal>
              <Reveal delay={120}>
                <div>
                  <span className="kicker">{item.category}</span>
                  <h1>{item.name}</h1>
                  <div className="price">${item.price.toFixed(2)}</div>
                  <p className="desc">{item.description}</p>
                  {item.ingredients && (
                    <>
                      <h3 style={{ fontFamily: "var(--font-display)", marginBottom: "0.5rem" }}>
                        Ingredients
                      </h3>
                      <div className="detail-tags">
                        {item.ingredients.map((ing) => (
                          <span className="detail-tag" key={ing}>
                            {ing}
                          </span>
                        ))}
                      </div>
                    </>
                  )}
                  {item.dietary && (
                    <>
                      <h3 style={{ fontFamily: "var(--font-display)", marginBottom: "0.5rem" }}>
                        Dietary
                      </h3>
                      <div className="detail-tags">
                        {item.dietary.map((d) => (
                          <span className="detail-tag" key={d}>
                            {d}
                          </span>
                        ))}
                      </div>
                    </>
                  )}
                  <Link href="/visit" className="btn btn-primary" style={{ marginTop: "1.5rem" }}>
                    Order at the Cafe
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {related.length > 0 && (
          <section style={{ paddingTop: 0 }}>
            <Reveal>
              <div className="section-head">
                <span className="kicker">You might also like</span>
                <h2 className="section-title">MORE FROM {item.category.toUpperCase()}</h2>
              </div>
            </Reveal>
            <div className="product-grid">
              {related.map((r) => (
                <ProductCard key={r.slug} item={r} />
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
