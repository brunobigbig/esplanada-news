'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { usePathname } from 'next/navigation';

const CATS = [
  { name: 'Política', slug: 'politica' },
  { name: 'Poder', slug: 'poder' },
  { name: 'Governo', slug: 'governo' },
  { name: 'Economia', slug: 'economia' },
  { name: 'Segurança', slug: 'seguranca' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header style={{ backgroundColor: '#141414', borderBottom: '1px solid #222222', position: 'sticky', top: 0, zIndex: 50 }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '60px' }}>

          {/* Logo */}
          <Link href="/" style={{ flexShrink: 0 }}>
            <span style={{ display: 'block', fontWeight: 900, fontSize: '24px', color: '#FFFFFF', textTransform: 'uppercase', letterSpacing: '-0.02em', lineHeight: 1 }}>
              ESPLANADA NEWS
            </span>
            <span style={{ display: 'block', fontSize: '10px', fontWeight: 700, color: '#555555', textTransform: 'uppercase', letterSpacing: '0.2em', marginTop: '2px' }}>
              PODER · POLÍTICA · BRASÍLIA
            </span>
          </Link>

          {/* Nav central — desktop */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: '32px' }} className="hidden md:flex">
            {CATS.map((cat) => {
              const active = pathname.includes(cat.slug);
              return (
                <Link
                  key={cat.slug}
                  href={`/categoria/${cat.slug}`}
                  style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.15em',
                    color: active ? '#F0F0F0' : '#666666',
                    textDecoration: active ? 'underline' : 'none',
                    textUnderlineOffset: '3px',
                    transition: 'color 150ms',
                  }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = '#F0F0F0')}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = active ? '#F0F0F0' : '#666666')}
                >
                  {cat.name}
                </Link>
              );
            })}
          </nav>

          {/* Links institucionais — desktop */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px', flexShrink: 0 }} className="hidden md:flex">
            {[{ name: 'Sobre', href: '/sobre' }, { name: 'Contato', href: '/contato' }].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.15em', color: '#444444', transition: 'color 150ms' }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = '#F0F0F0')}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = '#444444')}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Hamburger — mobile */}
          <button
            className="md:hidden"
            onClick={() => setOpen(!open)}
            style={{ color: '#A0A0A0', background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}
            aria-label="Menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div style={{ backgroundColor: '#0f0f0f', borderTop: '1px solid #1a1a1a' }} className="md:hidden">
          {CATS.map((cat) => (
            <Link
              key={cat.slug}
              href={`/categoria/${cat.slug}`}
              onClick={() => setOpen(false)}
              style={{ display: 'block', padding: '14px 16px', fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: '#A0A0A0', borderBottom: '1px solid #141414' }}
            >
              {cat.name}
            </Link>
          ))}
          {[{ name: 'Sobre', href: '/sobre' }, { name: 'Contato', href: '/contato' }].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              style={{ display: 'block', padding: '14px 16px', fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.15em', color: '#444444', borderBottom: '1px solid #141414' }}
            >
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
