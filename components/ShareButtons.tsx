'use client';

import { useState } from 'react';

interface Props {
  title: string;
  slug: string;
}

const btnStyle: React.CSSProperties = {
  border: '1px solid #222222',
  color: '#A0A0A0',
  backgroundColor: 'transparent',
  padding: '6px 16px',
  fontSize: '11px',
  fontWeight: 700,
  textTransform: 'uppercase',
  letterSpacing: '0.2em',
  cursor: 'pointer',
  textDecoration: 'none',
  display: 'inline-block',
};

export default function ShareButtons({ title, slug }: Props) {
  const [copied, setCopied] = useState(false);
  const url = `https://esplanadanews.com/${slug}`;
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  function handleCopy() {
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  function onEnter(e: React.MouseEvent<HTMLElement>) {
    (e.currentTarget as HTMLElement).style.borderColor = '#F0F0F0';
    (e.currentTarget as HTMLElement).style.color = '#F0F0F0';
  }
  function onLeave(e: React.MouseEvent<HTMLElement>) {
    (e.currentTarget as HTMLElement).style.borderColor = '#222222';
    (e.currentTarget as HTMLElement).style.color = '#A0A0A0';
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
      <span style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em', color: '#555555' }}>
        Compartilhar
      </span>

      <a
        href={`https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        style={btnStyle}
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
      >
        WhatsApp
      </a>

      <a
        href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        style={btnStyle}
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
      >
        X / Twitter
      </a>

      <button
        onClick={handleCopy}
        style={btnStyle}
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
      >
        {copied ? 'Copiado!' : 'Copiar link'}
      </button>
    </div>
  );
}
