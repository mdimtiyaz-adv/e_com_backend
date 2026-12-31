import Link from "next/link";

export function Breadcrumb({ current }: { current: string }) { return <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>{current}</span></nav>; }
