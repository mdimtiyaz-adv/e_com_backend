import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function SectionHeading({ eyebrow, title, link, linkLabel = "View all" }: { eyebrow?: string; title: string; link?: string; linkLabel?: string }) {
  return <div className="section-heading"><div>{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h2>{title}</h2></div>{link && <Link href={link} className="text-link">{linkLabel} <ArrowUpRight size={15} /></Link>}</div>;
}
