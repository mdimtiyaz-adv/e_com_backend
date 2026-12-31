"use client";
import { FormEvent, useState } from "react";

export function Newsletter() {
  const [email, setEmail] = useState(""); const [sent, setSent] = useState(false); const [error, setError] = useState("");
  const submit = (event: FormEvent) => { event.preventDefault(); if (!/^\S+@\S+\.\S+$/.test(email)) { setError("Please enter a valid email address."); return; } setError(""); setSent(true); };
  return <section className="newsletter"><div><p className="eyebrow">A LITTLE SOMETHING BEAUTIFUL</p><h2>Letters from Aurelia</h2><p>New collections, thoughtful stories and first access — delivered occasionally.</p></div>{sent ? <div className="newsletter-success">You’re on the list. Thank you for joining us.</div> : <form onSubmit={submit} className="newsletter-form"><label className="sr-only" htmlFor="newsletter-email">Email address</label><input id="newsletter-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Your email address" /> <button className="button button-dark" type="submit">Subscribe</button>{error && <small className="form-error">{error}</small>}</form>}</section>;
}
