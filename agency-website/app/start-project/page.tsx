import { InquiryForm } from '@/components/InquiryForm';

export const metadata = { title: 'Start a Project — Synthwave', description: 'Share your project context with Synthwave and start a useful first conversation.' };

export default function StartProject() {
  return <main><section className="page-hero"><div className="container"><div className="eyebrow">Start a project / 06</div><h1 style={{ marginTop: 24 }}>LET’S BUILD<br /><span style={{ color: 'var(--accent)' }}>WHAT’S NEXT.</span></h1><p className="lede">A little context helps us make the first conversation useful. Share what you know — the rest can unfold together.</p></div></section><section className="section"><div className="container form-shell"><div><div className="eyebrow">Project brief</div><h2 style={{ marginTop: 18 }}>THE GOOD STUFF STARTS WITH A FEW SIMPLE QUESTIONS.</h2><p style={{ marginTop: 25 }}>Tell us what you’re working on and where you want to go.</p></div><InquiryForm guided /></div></section></main>;
}


