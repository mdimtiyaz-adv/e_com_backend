'use client';
import Link from 'next/link';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useEffect, useState } from 'react';
export function Navbar(){const [scrolled,setScrolled]=useState(false);const [open,setOpen]=useState(false);useEffect(()=>{const f=()=>setScrolled(window.scrollY>20);window.addEventListener('scroll',f);return()=>window.removeEventListener('scroll',f)},[]);return <header className={`site-nav ${scrolled?'scrolled':''} ${open?'menu-open':''}`}><div className="container nav-inner"><Link href="/" className="wordmark" onClick={()=>setOpen(false)}>SYN<span>TH</span>WAVE</Link><nav className="nav-links" aria-label="Main navigation"><Link href="/services" onClick={()=>setOpen(false)}>Services</Link><Link href="/work" onClick={()=>setOpen(false)}>Our Work</Link><Link href="/about" onClick={()=>setOpen(false)}>About</Link><Link href="/insights" onClick={()=>setOpen(false)}>Insights</Link><Link href="/contact" onClick={()=>setOpen(false)}>Contact</Link><Link href="/start-project" className="nav-cta" style={{background:'#4c1d95',borderColor:'#8b5cf6',color:'#ffffff'}} onClick={()=>setOpen(false)}>Start a Project <ArrowUpRight size={14}/></Link></nav><button className="mobile-toggle" aria-label={open?'Close menu':'Open menu'} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div></header>}


