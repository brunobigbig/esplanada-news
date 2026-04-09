'use client';

import Link from 'next/link';

const LINKS = [
  { label: 'Sobre', href: '/sobre' },
  { label: 'Contato', href: '/contato' },
  { label: 'Política de Privacidade', href: '/politica-de-privacidade' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ backgroundColor: '#0f0f0f', borderTop: '1px solid #1a1a1a' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '40px 16px' }}>

        {/* Linha 1: logo + links */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '24px' }}>
          <div>
            <span style={{ display: 'block', fontWeight: 900, fontSize: '18px', color: '#FFFFFF', textTransform: 'uppercase', letterSpacing: '-0.02em' }}>
              ESPLANADA NEWS
            </span>
            <span style={{ display: 'block', fontSize: '10px', fontWeight: 700, color: '#444444', textTransform: 'uppercase', letterSpacing: '0.2em', marginTop: '4px' }}>
              PODER · POLÍTICA · BRASÍLIA
            </span>
          </div>

          <nav style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '24px' }}>
            {LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#444444' }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = '#F0F0F0')}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = '#444444')}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Linha 2: copyright */}
        <p style={{ fontSize: '11px', color: '#333333', marginTop: '32px' }}>
          © {year} Esplanada News · Todos os direitos reservados
        </p>
      </div>
    </footer>
  );
}
