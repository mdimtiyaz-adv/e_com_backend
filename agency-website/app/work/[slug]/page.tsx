import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '@/lib/data';
import { ProjectCard } from '@/components/ProjectCard';

export function generateStaticParams() { return projects.map((p) => ({ slug: p.slug })); }

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const found = projects.find((p) => p.slug === slug);
  if (!found) return notFound();
  const project = found;
  const related = projects.filter((p) => p.slug !== project.slug);
  return <main>
    <section className="page-hero"><div className="container"><div className="eyebrow">Selected work · {project.category}</div><h1 style={{ marginTop: 24 }}>{project.title}</h1><p className="lede">{project.description}</p><div className="case-hero-art"><div className={`project-art ${project.pattern}`} /></div></div></section>
    <section className="section"><div className="container case-content"><div><div className="eyebrow">The brief</div><h2>THE CHALLENGE</h2><p>{project.challenge}</p><h2>THE SOLUTION</h2><p>{project.solution}</p><h2>THE DETAILS</h2><div className="feature-list">{project.features.map((x, i) => <div className="feature" key={x}><span className="feature-num">0{i + 1}</span><div><h3>{x}</h3><p>Designed as part of the direction for {project.title}.</p></div></div>)}</div></div><aside className="case-sidebar"><div className="side-row"><span className="mono">Industry</span>{project.industry}</div><div className="side-row"><span className="mono">Category</span>{project.category}</div><div className="side-row"><span className="mono">Services</span>{project.services.join(' · ')}</div><div className="side-row"><span className="mono">Technology</span>{project.tech.join(' · ')}</div><div className="side-row"><span className="mono">Website</span><a href={project.url} target="_blank" rel="noreferrer">Open project ↗</a></div><div className="detail-panel" style={{ marginTop: 25 }}><div className="eyebrow">A note on this work</div><p style={{ marginTop: 12, fontSize: '.86rem' }}>A focused portfolio piece by Synthwave, built around clarity, craft and useful technology.</p></div></aside></div></section>
    <section className="section" style={{ background: 'var(--bg2)' }}><div className="container"><div className="section-head"><div><div className="eyebrow">Keep exploring</div><h2>MORE WORK.</h2></div></div><div className="work-grid">{related.map((p) => <ProjectCard key={p.slug} project={p} />)}</div></div></section>
    <section className="cta-section"><div className="container"><h2>YOUR NEXT<br /><span style={{ color: 'var(--accent)' }}>CASE STUDY?</span></h2><Link className="button" href="/start-project" style={{ marginTop: 30 }}>Start a project <ArrowUpRight size={16} /></Link></div></section>
  </main>;
}


