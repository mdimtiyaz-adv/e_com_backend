import { SectionHeading } from '@/components/SectionHeading';import { FilterProjects } from '@/components/FilterProjects';
export default function Work(){return <main><section className="page-hero"><div className="container"><div className="eyebrow">Selected work / 02</div><h1 style={{marginTop:24}}>IDEAS, MADE<br/><span style={{color:'var(--accent)'}}>VISIBLE.</span></h1><p className="lede">A growing collection of digital experiences and products. Each one shows how we think, design and build.</p></div></section><section className="section"><div className="container"><SectionHeading eyebrow="Portfolio" title="A FEW GOOD THINGS.">Explore selected work across hospitality, retail and digital commerce.</SectionHeading><FilterProjects/></div></section></main>}
export const metadata={title:'Selected Work — Synthwave',description:'Explore selected Synthwave work across websites and e-commerce.'};


