import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { JOURNAL_POSTS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Brewing guides, behind-the-scenes stories, seasonal drinks and cafe culture from Brew & Bloom.",
};

export default function JournalPage() {
  const [featured, ...rest] = JOURNAL_POSTS;
  return (
    <>
      <Navbar />
      <main>
        <div className="page-hero">
          <Reveal>
            <span className="kicker">The journal</span>
            <h1>STORIES &amp; SIPS</h1>
            <p>
              Brewing guides, cafe culture and the occasional strong opinion
              about foam.
            </p>
          </Reveal>
        </div>

        <section>
          <Reveal>
            <article className="journal-card" style={{ maxWidth: 900, margin: "0 auto" }}>
              <div className="journal-img" style={{ height: 320 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={featured.image} alt={featured.title} />
              </div>
              <div className="journal-body">
                <div className="journal-meta">
                  <span>{featured.category}</span>
                  <span>{featured.date}</span>
                  <span>{featured.readTime}</span>
                </div>
                <h3 style={{ fontSize: "1.6rem" }}>{featured.title}</h3>
                <p>{featured.excerpt}</p>
                <Link href={`/journal/${featured.slug}`} className="journal-link">
                  Read story →
                </Link>
              </div>
            </article>
          </Reveal>
        </section>

        <section style={{ paddingTop: 0 }}>
          <div className="journal-grid">
            {rest.map((p, i) => (
              <Reveal key={p.slug} delay={i * 80}>
                <article className="journal-card">
                  <div className="journal-img">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.image} alt={p.title} />
                  </div>
                  <div className="journal-body">
                    <div className="journal-meta">
                      <span>{p.category}</span>
                      <span>{p.readTime}</span>
                    </div>
                    <h3>{p.title}</h3>
                    <p>{p.excerpt}</p>
                    <Link href={`/journal/${p.slug}`} className="journal-link">
                      Read story →
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
