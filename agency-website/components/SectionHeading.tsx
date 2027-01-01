'use client';
import { motion, useReducedMotion } from 'framer-motion';
export function SectionHeading({ eyebrow, title, children }: { eyebrow: string; title: string; children?: React.ReactNode }){const reduced=useReducedMotion();return <motion.div className="section-head" initial={reduced?false:{opacity:0,y:18}} whileInView={reduced?undefined:{opacity:1,y:0}} viewport={{once:true,amount:.25}} transition={{duration:.6,ease:'easeOut'}}><div><div className="eyebrow">{eyebrow}</div><h2>{title}</h2></div>{children&&<p>{children}</p>}</motion.div>}
