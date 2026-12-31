import Link from "next/link";
export default function NotFound() { return <div className="page-wrap not-found"><p className="eyebrow">A LITTLE OFF COURSE</p><h1>Nothing here<br /><em>but possibility.</em></h1><p>The page you’re looking for may have moved. Let’s find you something beautiful instead.</p><Link href="/shop" className="button button-dark">Explore the collection</Link></div>; }
