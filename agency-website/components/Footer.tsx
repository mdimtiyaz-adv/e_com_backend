import Link from 'next/link';

export function Footer() {
  return <footer className="footer"><div className="container"><div className="footer-grid"><div><Link href="/" className="wordmark">SYN<span>TH</span>WAVE</Link><p className="footer-desc">Digital experiences, intelligent systems and technology that move businesses forward.</p></div><div><h4>Explore</h4><div className="footer-links"><Link href="/services">Services</Link><Link href="/work">Our Work</Link><Link href="/about">About Synthwave</Link><Link href="/insights">Insights</Link></div></div><div><h4>Start here</h4><div className="footer-links"><Link href="/contact">Contact us</Link><Link href="/start-project">Start a project</Link><a href="mailto:engimtiyaz121@gmail.com">engimtiyaz121@gmail.com</a><a href="tel:+9779715555315">+977 971 5555315</a></div></div><div><h4>Elsewhere</h4><div className="footer-links"><a href="https://www.linkedin.com/in/md-imtiyaz-ansari/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://x.com/" target="_blank" rel="noreferrer">X / Twitter ↗</a></div></div></div><div className="footer-bottom"><span>© Synthwave</span><span>Privacy Policy &nbsp; · &nbsp; Terms & Conditions</span></div></div></footer>;
}


