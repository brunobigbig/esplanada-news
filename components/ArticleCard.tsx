'use client';

import Link from 'next/link';
import Image from 'next/image';
import type { Post } from '@/lib/api';

function timeAgo(dateStr: string | undefined | null): string {
  if (!dateStr) return '';
  const diff = Date.now() - new Date(dateStr.replace(' ', 'T')).getTime();
  if (isNaN(diff)) return '';
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'agora';
  if (mins < 60) return `${mins}min`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h`;
  return `${Math.floor(hours / 24)}d`;
}

interface Props {
  post: Post;
  variant?: 'hero' | 'grid' | 'compact';
  index?: number;
}

export default function ArticleCard({ post, variant = 'grid', index }: Props) {

  /* ── HERO ─────────────────────────────────────────────────────────── */
  if (variant === 'hero') {
    return (
      <Link
        href={`/${post.slug}`}
        className="group"
        style={{ position: 'relative', height: '480px', overflow: 'hidden', display: 'block' }}
      >
        {/* Image */}
        {post.imageUrl ? (
          <Image
            src={post.imageUrl}
            alt={post.title}
            fill
            priority
            className="object-cover group-hover:scale-105 transition-transform duration-700"
            sizes="100vw"
          />
        ) : (
          <div style={{ position: 'absolute', inset: 0, backgroundColor: '#1a1a1a' }} />
        )}

        {/* Overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.4) 60%, transparent 100%)',
          }}
        />

        {/* Content */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, padding: '40px' }}>
          {post.category && (
            <span style={{ display: 'block', fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.3em', color: '#A0A0A0', marginBottom: '12px' }}>
              {post.category}
            </span>
          )}
          <h2
            className="group-hover:opacity-80 transition-opacity duration-200"
            style={{ fontSize: '48px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '-0.02em', color: '#FFFFFF', lineHeight: 1.05, maxWidth: '800px' }}
          >
            {post.title}
          </h2>
          <span style={{ display: 'block', fontSize: '11px', color: '#444444', marginTop: '16px' }}>
            {timeAgo(post.publishedAt || post.createdAt)}
          </span>
        </div>
      </Link>
    );
  }

  /* ── COMPACT ──────────────────────────────────────────────────────── */
  if (variant === 'compact') {
    const num = index !== undefined ? String(index).padStart(2, '0') : '—';
    return (
      <Link
        href={`/${post.slug}`}
        className="group"
        style={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-start', gap: '16px', padding: '16px 0', borderBottom: '1px solid #1f1f1f' }}
      >
        <span style={{ fontSize: '11px', fontWeight: 700, color: '#333333', minWidth: '28px', flexShrink: 0, paddingTop: '2px', fontVariantNumeric: 'tabular-nums' }}>
          {num}
        </span>
        <div style={{ flex: 1, minWidth: 0 }}>
          {post.category && (
            <span style={{ display: 'block', fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em', color: '#555555', marginBottom: '4px' }}>
              {post.category}
            </span>
          )}
          <h3
            className="line-clamp-2 group-hover:text-white transition-colors duration-150"
            style={{ fontSize: '14px', fontWeight: 600, color: '#CCCCCC', lineHeight: 1.35 }}
          >
            {post.title}
          </h3>
        </div>
      </Link>
    );
  }

  /* ── GRID (default) ───────────────────────────────────────────────── */
  return (
    <Link
      href={`/${post.slug}`}
      className="group"
      style={{ display: 'block', backgroundColor: '#1a1a1a', borderLeft: '3px solid #333333', overflow: 'hidden', transition: 'background-color 150ms, border-left-color 150ms' }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderLeftColor = '#A0A0A0';
        el.style.backgroundColor = '#1f1f1f';
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderLeftColor = '#333333';
        el.style.backgroundColor = '#1a1a1a';
      }}
    >
      {post.imageUrl && (
        <div style={{ position: 'relative', width: '100%', height: '200px', overflow: 'hidden' }}>
          <Image
            src={post.imageUrl}
            alt={post.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, 33vw"
            loading="lazy"
          />
        </div>
      )}
      <div style={{ padding: '16px' }}>
        {post.category && (
          <span style={{ display: 'block', fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em', color: '#666666', marginBottom: '8px' }}>
            {post.category}
          </span>
        )}
        <h3
          className="line-clamp-3"
          style={{ fontSize: '14px', fontWeight: 700, textTransform: 'uppercase', color: '#EEEEEE', lineHeight: 1.3 }}
        >
          {post.title}
        </h3>
        <span style={{ display: 'block', fontSize: '11px', color: '#444444', marginTop: '10px' }}>
          {timeAgo(post.publishedAt || post.createdAt)}
        </span>
      </div>
    </Link>
  );
}
