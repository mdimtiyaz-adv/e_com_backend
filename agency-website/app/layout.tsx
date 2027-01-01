import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: { default: 'NEXORA — Building What’s Next', template: '%s — NEXORA' },
  description: 'NEXORA builds digital experiences, intelligent systems and technology that move businesses forward.',
  openGraph: { title: 'NEXORA — Building What’s Next', description: 'Digital experiences, intelligent automation and software solutions for ambitious businesses.', type: 'website' }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Navbar />{children}<Footer /></body></html>;
}
