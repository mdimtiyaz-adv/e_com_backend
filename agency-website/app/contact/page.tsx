import { Mail, MapPin, Phone } from 'lucide-react';
import { InquiryForm } from '@/components/InquiryForm';

export const metadata = { title: 'Contact Synthwave', description: 'Start a conversation with Synthwave about your next digital project.' };

export default function Contact() {
  return <main><section className="page-hero"><div className="container"><div className="eyebrow">Contact / 05</div><h1 style={{ marginTop: 24 }}>LET’S MAKE<br /><span style={{ color: 'var(--accent)' }}>SOMETHING USEFUL.</span></h1><p className="lede">Have a question, an idea or a problem you want to untangle? Start with a note. We’ll get back to you with a thoughtful next step.</p></div></section><section className="section"><div className="container form-shell"><div><div className="eyebrow">Find us here</div><h2 style={{ marginTop: 18 }}>A GOOD CONVERSATION CAN START ANYWHERE.</h2><div className="feature-list" style={{ marginTop: 55 }}><div className="feature"><Mail size={18} color="var(--accent)" /><div><h3>Email</h3><p>engimtiyaz121@gmail.com</p></div></div><div className="feature"><Phone size={18} color="var(--accent)" /><div><h3>Phone</h3><p>+977 971 5555315</p></div></div><div className="feature"><MapPin size={18} color="var(--accent)" /><div><h3>Studio</h3><p>Remote-first, working across time zones.</p></div></div></div></div><div><div className="eyebrow" style={{ marginBottom: 18 }}>Tell us a little more</div><InquiryForm /></div></div></section></main>;
}


