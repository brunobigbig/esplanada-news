'use client';

import { useState } from 'react';
import ArticleCard from './ArticleCard';
import type { Post } from '@/lib/api';

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  'https://orm-as-a-service-backend-production.up.railway.app';

interface Props {
  portalSlug: string;
}

export default function LoadMoreButton({ portalSlug }: Props) {
  const [posts, setPosts] = useState<Post[]>([]);
  const [page, setPage] = useState(2);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  async function loadMore() {
    setLoading(true);
    try {
      const res = await fetch(
        `${API_URL}/api/public/portals/${portalSlug}/posts?page=${page}`
      );
      const json = await res.json();
      const newPosts: Post[] = (json?.data || []).map((r: Record<string, unknown>) => ({
        id: r.id as string,
        title: (r.title as string) || '',
        slug: (r.slug as string) || '',
        excerpt: (r.meta_description as string) || '',
        content: (r.content as string) || '',
        imageUrl: r.featured_image_url as string | undefined,
        category: (r.category as string) || 'Geral',
        author: (r.author as string) || '',
        publishedAt: r.published_at as string | undefined,
        createdAt: r.created_at as string | undefined,
      }));

      if (newPosts.length === 0) {
        setHasMore(false);
      } else {
        setPosts((prev) => [...prev, ...newPosts]);
        setPage((prev) => prev + 1);
        if (newPosts.length < 10) setHasMore(false);
      }
    } catch {
      setHasMore(false);
    }
    setLoading(false);
  }

  return (
    <>
      {posts.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {posts.map((post) => (
            <ArticleCard key={post.id} post={post} variant="grid" />
          ))}
        </div>
      )}

      {hasMore && (
        <div className="text-center py-8">
          <button
            onClick={loadMore}
            disabled={loading}
            style={{
              border: '1px solid #222222',
              color: loading ? '#555555' : '#A0A0A0',
              backgroundColor: 'transparent',
              padding: '12px 40px',
              fontSize: '11px',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.2em',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.4 : 1,
              transition: 'border-color 150ms, color 150ms',
            }}
            onMouseEnter={(e) => {
              if (!loading) {
                (e.currentTarget as HTMLButtonElement).style.borderColor = '#F0F0F0';
                (e.currentTarget as HTMLButtonElement).style.color = '#F0F0F0';
              }
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = '#222222';
              (e.currentTarget as HTMLButtonElement).style.color = loading ? '#555555' : '#A0A0A0';
            }}
          >
            {loading ? 'Carregando...' : 'Carregar mais'}
          </button>
        </div>
      )}
    </>
  );
}
