import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { createClient } from '@supabase/supabase-js';

const inter = Inter({ subsets: ['latin'], weight: ['400','600','700','900'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'Esplanada News — Poder. Política. Brasília.',
  description: 'Portal independente de jornalismo político sediado em Brasília.',
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
  const { data } = await supabase.from('portals').select('ga_id').eq('slug', 'esplanada-news').single();
  const gaId = data?.ga_id;

  return (
    <html lang='pt-BR' className={inter.variable}>
      {gaId && (
        <head>
          <script async={true} src={'https://www.googletagmanager.com/gtag/js?id=' + gaId} />
          <script dangerouslySetInnerHTML={{ __html: "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','" + gaId + "');" }} />
        </head>
      )}
      <body style={{backgroundColor:'#141414', color:'#F0F0F0', fontFamily:'var(--font-inter)'}}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}