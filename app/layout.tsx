import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollReveal from '@/components/ScrollReveal';
import FloatingChat from '@/components/FloatingChat';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const display = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-display' });

export const metadata: Metadata = {
  title: {
    default: 'O-Max Staffing | Offshore Staffing Redefined',
    template: '%s | O-Max Staffing'
  },
  description:
    'O-Max Staffing builds dedicated bilingual teams in the Dominican Republic and Colombia for U.S. companies — and meaningful careers for skilled professionals. 850+ employees, 5 offices, 10+ years of retention excellence.',
  metadataBase: new URL('https://www.omaxstaffing.com'),
  openGraph: {
    title: 'O-Max Staffing | Offshore Staffing Redefined',
    description:
      'Dedicated bilingual teams for U.S. companies and rewarding careers for skilled professionals. 850+ employees across 5 offices in the Dominican Republic and Colombia.',
    type: 'website'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${display.variable}`}>
      <body className="font-sans">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <FloatingChat />
        <ScrollReveal />
      </body>
    </html>
  );
}
