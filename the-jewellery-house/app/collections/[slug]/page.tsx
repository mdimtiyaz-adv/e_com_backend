import Image from "next/image";
import { notFound } from "next/navigation";
import { collections, products } from "@/lib/data";
import { Breadcrumb } from "@/components/breadcrumb";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";

export function generateStaticParams() { return collections.map((collection) => ({ slug: collection.slug })); }
export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const collection = collections.find((item) => item.slug === slug); if (!collection) notFound(); const items = products.filter((product) => product.collections.includes(slug)); return <div className="page-wrap collection-page"><Breadcrumb current={collection.name} /><section className="collection-hero"><div className="collection-hero-image"><Image src={collection.image} alt={collection.name} fill priority sizes="(max-width: 800px) 100vw, 52vw" /></div><div className="collection-hero-copy"><p className="eyebrow">{collection.eyebrow}</p><h1>{collection.name}</h1><p>{collection.description}</p><span className="collection-count">{items.length} considered pieces</span></div></section><div className="collection-products"><div className="shop-toolbar simple"><p><span>{items.length}</span> pieces in the edit</p><div className="shop-sort"><label htmlFor="collection-sort">Sort by</label><select id="collection-sort"><option>Featured</option><option>Newest</option><option>Price: Low to High</option></select></div></div><div className="shop-grid">{items.map((product, index) => <Reveal key={product.id} delay={(index % 4) * 0.05}><ProductCard product={product} /></Reveal>)}</div></div></div>; }
