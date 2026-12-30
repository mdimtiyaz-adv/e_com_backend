import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { JOURNAL_POSTS } from "@/lib/data";

export function generateStaticParams() {
  return JOURNAL_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = JOURNAL_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Not found" };
  return { title: post.title, description: post.excerpt };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = JOURNAL_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = JOURNAL_POSTS.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <>
      <Navbar />
      <main>
        <section>
          <div className="article-hero-img">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={post.image} alt={post.title} />
          </div>
          <div className="article-body">
            <Reveal>
              <Link href="/journal" className="back-link">
                ← Back to Journal
              </Link>
              <div className="article-meta">
                <span>{post.category}</span>
                <span>{post.date}</span>
                <span>{post.readTime}</span>
              </div>
              <h1>{post.title}</h1>
              {post.content.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </Reveal>
          </div>
        </section>

        <section style={{ paddingTop: 0 }}>
          <Reveal>
            <div className="section-head">
              <span className="kicker">Keep reading</span>
              <h2 className="section-title">MORE FROM THE JOURNAL</h2>
            </div>
          </Reveal>
          <div className="journal-grid">
            {related.map((p) => (
              <article className="journal-card" key={p.slug}>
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
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
