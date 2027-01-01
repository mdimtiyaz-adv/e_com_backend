import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { insights } from '@/lib/data';

export function generateStaticParams() { return insights.map((article) => ({ slug: article.slug })); }

export default async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const found = insights.find((item) => item.slug === slug);
  if (!found) return notFound();
  const article = found;
  return <main><section className="page-hero"><div className="container" style={{ maxWidth: 950 }}><div className="eyebrow">{article.category} · {article.readingTime}</div><h1 style={{ marginTop: 24 }}>{article.title}</h1><p className="lede">{article.excerpt}</p></div></section><article className="article-body"><p className="mono muted">Synthwave editorial</p><p>Good digital work begins with a question that is specific enough to act on. Not “How do we use the latest thing?” but “Where are people losing time, confidence or momentum — and what could make that better?”</p><h2>Start with the work, not the tool</h2><p>Technology changes quickly. The underlying friction in a business usually changes more slowly. Before reaching for a platform, model or framework, map the moment where the experience breaks down. Talk to the people closest to it. Look for repetition, ambiguity and handoffs.</p><p>That first layer of understanding creates a better brief. It also makes it easier to say no to ideas that sound exciting but do not improve the actual experience.</p><h2>Make the invisible visible</h2><p>A useful prototype is not a finished answer. It is a way to make a decision easier. Show the flow, test the language and put the trade-offs in front of the people who will live with them. Clarity compounds when a team can respond to something tangible.</p><p>Whether you are redesigning a website or exploring an AI workflow, the goal is the same: make the next decision more informed than the last one.</p><h2>Leave room for what you learn</h2><p>The best launches are not endings. They are the start of a tighter loop between intention and reality. Measure what matters, listen to the edge cases and keep improving the parts that help people move.</p><Link href="/insights" className="card-link" style={{ marginTop: 45 }}><ArrowLeft size={15} /> Back to insights</Link></article></main>;
}


