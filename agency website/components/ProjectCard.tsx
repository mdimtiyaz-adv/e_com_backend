import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/lib/data';

export function ProjectCard({ project }: { project: Project }) {
  return <article className="project-card"><Link href={`/work/${project.slug}`}><div className="project-visual"><div className={`project-art ${project.pattern}`} /></div><div className="project-meta"><span className="tag">{project.category}</span><h3>{project.title}</h3><p>{project.description}</p></div></Link><div className="project-actions"><Link className="card-link" href={`/work/${project.slug}`}>View details <ArrowUpRight size={15} /></Link><a className="card-link" href={project.url} target="_blank" rel="noreferrer">Open website <ArrowUpRight size={15} /></a></div></article>;
}
