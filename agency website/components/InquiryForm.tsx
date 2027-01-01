'use client';
import { useState } from 'react';
import { services } from '@/lib/data';

export function InquiryForm({ guided = false }: { guided?: boolean }) {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const next: string[] = [];
    ['name', 'email', 'description'].forEach((key) => { if (!String(data.get(key) || '').trim()) next.push(key); });
    if (!String(data.get('email') || '').includes('@')) next.push('valid email');
    if (guided && !selected.length) next.push('at least one service');
    setErrors(next);
    if (!next.length) setSubmitted(true);
  }
  function toggle(service: string) { setSelected((value) => value.includes(service) ? value.filter((item) => item !== service) : [...value, service]); }
  if (submitted) return <div className="form" style={{ paddingTop: 28 }}><div className="eyebrow">Brief ready</div><h3 style={{ margin: '18px 0' }}>Thanks — your brief is ready for the next step.</h3><p>Connect this form to your preferred email or CRM endpoint to deliver submissions.</p><button className="button ghost" style={{ marginTop: 25 }} onClick={() => setSubmitted(false)}>Send another</button></div>;
  return <form className="form" onSubmit={submit} noValidate>{errors.length > 0 && <div className="form-error" style={{ paddingTop: 18 }}>Please check: {errors.join(', ')}.</div>}<div className="field"><label htmlFor="name">Full name *</label><input id="name" name="name" placeholder="Your name" /></div><div className="field"><label htmlFor="email">Email *</label><input id="email" name="email" type="email" placeholder="you@company.com" /></div><div className="field"><label htmlFor="company">Company / Business</label><input id="company" name="company" placeholder="Your company" /></div>{guided ? <><div className="field"><label>Services needed *</label><div className="check-grid">{services.map((service) => <button type="button" className={`check ${selected.includes(service.title) ? 'selected' : ''}`} key={service.slug} onClick={() => toggle(service.title)}>{service.title}</button>)}</div></div><div className="field"><label htmlFor="industry">Industry</label><input id="industry" name="industry" placeholder="What world do you work in?" /></div></> : <div className="field"><label htmlFor="service">Service interested in</label><select id="service" name="service" defaultValue=""><option value="" disabled>Select a service</option>{services.map((service) => <option key={service.slug}>{service.title}</option>)}</select></div>}<div className="field"><label htmlFor="budget">Estimated budget</label><select id="budget" name="budget" defaultValue=""><option value="" disabled>Choose a range</option><option>$5k – $10k</option><option>$10k – $25k</option><option>$25k – $50k</option><option>$50k+</option></select></div><div className="field"><label htmlFor="description">Project description *</label><textarea id="description" name="description" placeholder="Tell us what you’re working on, what is not working today and where you want to go." /></div>{guided && <div className="field"><label htmlFor="timeline">Expected timeline</label><input id="timeline" name="timeline" placeholder="e.g. Launch this summer" /></div>}<button className="button" type="submit" style={{ marginTop: 24 }}>Submit inquiry ↗</button></form>;
}
