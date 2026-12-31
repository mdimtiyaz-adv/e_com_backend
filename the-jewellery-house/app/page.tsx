import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import { collections, products } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { Newsletter } from "@/components/newsletter";

export default function HomePage() {
  return <>
    <section className="hero"><div className="hero-copy"><p className="eyebrow">THE AURELIA EDIT · 2025</p><h1>The art of<br /><em>timeless</em> elegance.</h1><p className="hero-intro">Discover jewellery designed to become part of your story.</p><div className="hero-actions"><Link href="/shop" className="button button-dark">Explore the collection <ArrowUpRight size={16} /></Link><Link href="/shop?filter=new" className="text-link">Shop new arrivals <ArrowUpRight size={15} /></Link></div></div><div className="hero-image"><Image src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1600&q=88" alt="Aurelia gold jewellery arranged on a warm stone surface" fill priority sizes="(max-width: 800px) 100vw, 58vw" /><div className="hero-caption"><span>01</span><span>THE LIGHT WITHIN</span><span>↓</span></div></div><div className="hero-scroll"><ArrowDown size={16} /> Scroll to discover</div></section>

    <section className="section collections-section"><SectionHeading eyebrow="A CURATED POINT OF VIEW" title="Discover our collections" link="/collections/everyday-elegance" linkLabel="View all collections" /><div className="collection-grid">{collections.map((collection, index) => <Reveal key={collection.slug} delay={index * 0.05}><Link href={`/collections/${collection.slug}`} className="collection-card"><div className="collection-image"><Image src={collection.image} alt={collection.name} fill sizes="(max-width: 700px) 50vw, 25vw" /></div><div className="collection-card-meta"><span>{collection.name}</span><ArrowUpRight size={16} /></div></Link></Reveal>)}</div></section>

    <section className="section bestsellers-section"><SectionHeading eyebrow="THE EDIT" title="The pieces everyone loves" link="/shop" linkLabel="Shop all pieces" /><div className="product-grid product-grid-4">{products.slice(0, 8).map((product, index) => <Reveal key={product.id} delay={(index % 4) * 0.05}><ProductCard product={product} priority={index < 4} /></Reveal>)}</div></section>

    <section className="story-split section"><div className="story-image"><Image src="https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?auto=format&fit=crop&w=1000&q=86" alt="Close-up detail of a gold jewellery piece" fill sizes="(max-width: 800px) 100vw, 50vw" /></div><div className="story-copy"><p className="eyebrow">OUR PHILOSOPHY</p><h2>Beauty in<br /><em>every detail.</em></h2><p>At Aurelia, we believe the pieces we wear should feel like a natural extension of who we are — thoughtful, quietly expressive and made to stay with us.</p><p>Every curve, clasp and glint is considered. The result is jewellery that feels personal from the very first wear, and more yours with every chapter.</p><Link href="/about" className="button button-outline">Discover our story <ArrowUpRight size={15} /></Link></div></section>

    <section className="campaign"><Image src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1800&q=88" alt="Layered gold jewellery in soft, warm light" fill sizes="100vw" /><div className="campaign-overlay"><p className="eyebrow">AURELIA, IN LIGHT</p><h2>Made to be<br /><em>treasured.</em></h2><Link href="/collections/the-golden-edit" className="button button-light">Shop the golden edit <ArrowUpRight size={15} /></Link></div></section>

    <section className="section arrivals-section"><SectionHeading eyebrow="JUST IN" title="New arrivals" link="/shop" linkLabel="Discover what’s new" /><div className="product-grid product-grid-4">{products.slice(8, 12).map((product, index) => <Reveal key={product.id} delay={index * 0.05}><ProductCard product={product} /></Reveal>)}</div></section>

    <section className="craft-banner"><div className="craft-copy"><p className="eyebrow">THE AURELIA STANDARD</p><h2>Made slowly.<br /><em>Made to last.</em></h2><p>We pay attention to the things you feel before you can name them: the weight in your hand, the way a surface catches light, the ease of a clasp.</p><Link href="/craftsmanship" className="text-link">Explore our craftsmanship <ArrowUpRight size={15} /></Link></div><div className="craft-image"><Image src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1000&q=88" alt="Fine gold bracelet detail" fill sizes="(max-width: 800px) 100vw, 48vw" /><span className="craft-stamp"><Sparkles size={18} /> HAND<br />FINISHED</span></div></section>

    <section className="reviews section"><div className="reviews-intro"><p className="eyebrow">IN THEIR WORDS</p><h2>Words from<br /><em>our community.</em></h2><p className="fine-print">Fictional demonstration reviews shown for design purposes.</p></div><div className="review-list"><blockquote>“The kind of piece you reach for without thinking — and then notice in every reflection.”<footer>— Clara M. <span>· Celeste Signet Ring</span></footer></blockquote><blockquote>“Beautifully understated. It arrived feeling like a gift to my future self.”<footer>— Isabelle R. <span>· Solstice Pendant</span></footer></blockquote><blockquote>“The details are so considered, from the weight of the chain to the packaging.”<footer>— Maya K. <span>· Luna Chain Bracelet</span></footer></blockquote></div></section>
    <Newsletter />
  </>;
}
