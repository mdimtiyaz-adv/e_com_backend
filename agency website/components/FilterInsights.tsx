'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { insights } from '@/lib/data';

export function FilterInsights() {
  const [filter, setFilter] = useState('All');
  const filters = ['All', 'AI & Automation', 'Web Development', 'Digital Strategy', 'SEO', 'Product Design', 'Business Technology'];
  const shown = filter === 'All' ? insights : insights.filter((article) => article.category === filter);
  return <><div className="filter-row">{filters.map((item) => <button className={`filter-button ${filter === item ? 'active' : ''}`} key={item} onClick={() => setFilter(item)}>{item}</button>)}</div><div className="article-grid">{shown.map((article) => <Link href={`/insights/${article.slug}`} className="article-card" key={article.slug}><span className="tag">{article.category}</span><h3>{article.title}</h3><p>{article.excerpt}</p><div className="article-foot"><span>{article.readingTime}</span><ArrowUpRight size={15} /></div></Link>)}</div></>;
}
