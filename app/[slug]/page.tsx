import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import ReactMarkdown from 'react-markdown';
import { fetchPost, fetchPostsByCategory } from '@/lib/api';
import ArticleCard from '@/components/ArticleCard';
import ShareButtons from '@/components/ShareButtons';

export const dynamic = 'force-dynamic';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await fetchPost('esplanada-news', slug).catch(() => null);
  if (!post) return { title: 'Esplanada News' };

  return {
    title: (post.metaTitle || post.title) + ' | Esplanada News',
    description: post.metaDescription || post.excerpt,
    openGraph: {
      title: post.metaTitle || post.title,
      description: post.metaDescription || post.excerpt || '',
      images: post.imageUrl ? [post.imageUrl] : [],
      type: 'article',
      publishedTime: post.publishedAt,
    },
    alternates: {
      canonical: `https://esplanadanews.com/${slug}`,
    },
  };
}

function JsonLd({ post }: { post: Awaited<ReturnType<typeof fetchPost>> }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: post.title,
    datePublished: post.publishedAt,
    author: { '@type': 'Person', name: post.author || 'Redação Esplanada News' },
    publisher: { '@type': 'Organization', name: 'Esplanada News' },
    image: post.imageUrl,
    description: post.excerpt,
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

function SectionLabel({ text }: { text: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
      <div style={{ width: '2px', height: '18px', backgroundColor: '#A0A0A0', flexShrink: 0 }} />
      <span style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase' as const, letterSpacing: '0.25em', color: '#A0A0A0' }}>
        {text}
      </span>
      <div style={{ flex: 1, height: '1px', backgroundColor: '#1a1a1a' }} />
    </div>
  );
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const post = await fetchPost('esplanada-news', slug).catch(() => null);
  if (!post) notFound();

  const relatedData = await fetchPostsByCategory('esplanada-news', post.category || 'geral').catch(() => ({ posts: [] }));
  const related = relatedData.posts.filter((p) => p.slug !== slug).slice(0, 3);

  const words = post.content?.split(/\s+/).length || 0;
  const readTime = Math.max(1, Math.ceil(words / 200));
  const date = post.publishedAt
    ? new Intl.DateTimeFormat('pt-BR', { dateStyle: 'long' }).format(new Date(post.publishedAt.replace(' ', 'T')))
    : '';

  const catSlug = post.category
    ? post.category.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '-')
    : null;

  return (
    <>
      <JsonLd post={post} />

      <div style={{ maxWidth: '820px', margin: '0 auto', padding: '32px 16px' }}>

        {/* Breadcrumb */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#555555', marginBottom: '24px' }}>
          <Link href="/" style={{ color: '#555555', textDecoration: 'none' }}>Início</Link>
          <span>›</span>
          {post.category && catSlug && (
            <>
              <Link href={`/categoria/${catSlug}`} style={{ color: '#555555', textDecoration: 'none' }}>{post.category}</Link>
              <span>›</span>
            </>
          )}
          <span style={{ color: '#A0A0A0', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '300px' }}>
            {post.title}
          </span>
        </nav>

        {/* Separator */}
        <div style={{ height: '1px', backgroundColor: '#1a1a1a', marginBottom: '24px' }} />

        {/* Category */}
        {post.category && (
          <span style={{ display: 'block', fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em', color: '#A0A0A0', marginBottom: '16px' }}>
            {post.category}
          </span>
        )}

        {/* Title */}
        <h1 style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '-0.02em', color: '#FFFFFF', lineHeight: 1.1, marginBottom: '24px' }}>
          {post.title}
        </h1>

        {/* Separator */}
        <div style={{ height: '1px', backgroundColor: '#1a1a1a', marginBottom: '20px' }} />

        {/* Byline */}
        <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '8px', fontSize: '12px', color: '#555555', marginBottom: '32px' }}>
          {post.author && <span>Por {post.author}</span>}
          {post.author && date && <span>·</span>}
          {date && <span>{date}</span>}
          <span>·</span>
          <span>{readTime} min de leitura</span>
        </div>

        {/* Hero image */}
        {post.imageUrl && (
          <div style={{ position: 'relative', width: '100%', aspectRatio: '16/9', overflow: 'hidden', marginBottom: '40px' }}>
            <Image
              src={post.imageUrl}
              alt={post.title}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 820px"
            />
          </div>
        )}

        {/* Body */}
        <div className="prose prose-invert max-w-none" style={{ marginBottom: '48px' }}>
          <ReactMarkdown>{post.content || ''}</ReactMarkdown>
        </div>

        {/* Separator */}
        <div style={{ height: '1px', backgroundColor: '#222222', marginBottom: '24px' }} />

        {/* Share */}
        <ShareButtons title={post.title} slug={post.slug} />

        {/* Related */}
        {related.length > 0 && (
          <section style={{ marginTop: '64px' }}>
            <SectionLabel text="Leia também" />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '16px' }}>
              {related.map((p) => (
                <ArticleCard key={p.id} post={p} variant="grid" />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
