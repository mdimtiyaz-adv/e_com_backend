import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { services } from '@/lib/data';
import { FAQ } from '@/components/FAQ';

export function generateStaticParams() { return services.map((s) => ({ slug: s.slug })); }

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const found = services.find((s) => s.slug === slug);
  if (!found) return notFound();
  const service = found;
  return <main>
    <section className="page-hero"><div className="container"><div className="eyebrow">Service / {service.number}</div><h1 style={{ marginTop: 24, maxWidth: 950 }}>{service.title}</h1><p className="lede">{service.description}</p></div></section>
    <section className="section"><div className="container detail-intro"><div><div className="eyebrow">The opportunity</div><h2 style={{ marginTop: 18 }}>MAKE COMPLEXITY FEEL SIMPLE.</h2></div><div className="detail-copy"><p>{service.short} Our approach connects the right decisions across strategy, design and technology so the finished thing has a reason to exist — and a clear job to do.</p><Link className="button" href="/start-project" style={{ marginTop: 25 }}>Discuss this service <ArrowUpRight size={16} /></Link></div></div></section>
    <section className="section" style={{ background: 'var(--bg2)' }}><div className="container"><div className="detail-grid"><div className="detail-panel"><div className="eyebrow">01 — Deliverables</div><h3>What we make</h3><ul>{service.deliverables.map((x) => <li key={x}>{x}</li>)}</ul></div><div className="detail-panel"><div className="eyebrow">02 — Capabilities</div><h3>What we bring</h3><ul>{service.capabilities.map((x) => <li key={x}>{x}</li>)}</ul></div><div className="detail-panel"><div className="eyebrow">03 — Use cases</div><h3>Where it helps</h3><ul>{service.useCases.map((x) => <li key={x}>{x}</li>)}</ul></div></div></div></section>
    <section className="section"><div className="container split"><div><div className="eyebrow">Our implementation process</div><h2 style={{ marginTop: 18 }}>THOUGHTFUL FROM FIRST CALL TO LAUNCH.</h2></div><div className="feature-list">{[['01', 'Frame', 'Clarify the problem, audience and measures of success.'], ['02', 'Shape', 'Turn the direction into flows, prototypes and a buildable plan.'], ['03', 'Create', 'Design, develop and test in close, visible collaboration.'], ['04', 'Improve', 'Launch with learning loops and a path for what comes next.']].map((x) => <div className="feature" key={x[0]}><span className="feature-num">{x[0]}</span><div><h3>{x[1]}</h3><p>{x[2]}</p></div></div>)}</div></div></section>
    <section className="section" style={{ paddingTop: 0 }}><div className="container"><div className="eyebrow">Good questions</div><h2 style={{ margin: '18px 0 45px' }}>BEFORE WE BUILD.</h2><FAQ /></div></section>
    <section className="cta-section"><div className="container"><h2>HAVE A<br /><span style={{ color: 'var(--accent)' }}>GOOD PROBLEM?</span></h2><p>Let’s turn it into a useful next step.</p><Link className="button" href="/start-project" style={{ marginTop: 30 }}>Start a project <ArrowUpRight size={16} /></Link></div></section>
  </main>;
}
