import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: { default: 'Synthwave — Building What’s Next', template: '%s — Synthwave' },
  description: 'Synthwave builds digital experiences, intelligent systems and technology that move businesses forward.',
  openGraph: { title: 'Synthwave — Building What’s Next', description: 'Digital experiences, intelligent automation and software solutions for ambitious businesses.', type: 'website' }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Navbar />{children}<Footer /></body></html>;
}


