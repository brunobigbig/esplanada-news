import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '600', '700', '900'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Esplanada News — Poder. Política. Brasília.',
  description: 'Portal independente de jornalismo político e investigativo sediado em Brasília.',
  metadataBase: new URL('https://esplanadanews.com'),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body style={{ backgroundColor: '#141414', color: '#F0F0F0', fontFamily: 'var(--font-inter)' }}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}