import { SectionHeading } from '@/components/SectionHeading';import { FilterInsights } from '@/components/FilterInsights';
export default function Insights(){return <main><section className="page-hero"><div className="container"><div className="eyebrow">Insights / 04</div><h1 style={{marginTop:24}}>THOUGHTS FOR<br/><span style={{color:'var(--accent)'}}>WHAT’S NEXT.</span></h1><p className="lede">Useful notes on AI, technology, product design and the decisions that help businesses move forward.</p></div></section><section className="section"><div className="container"><SectionHeading eyebrow="From the studio" title="A LITTLE CLARITY.">Ideas and practical guidance from the Synthwave point of view.</SectionHeading><FilterInsights/></div></section></main>}
export const metadata={title:'Insights — Synthwave',description:'Useful notes on AI, technology, product design and digital strategy.'};


