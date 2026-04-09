import { fetchPosts } from '@/lib/api';
import ArticleCard from '@/components/ArticleCard';
import LoadMoreButton from '@/components/LoadMoreButton';

export const dynamic = 'force-dynamic';

function SectionLabel({ text }: { text: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
      <div style={{ width: '2px', height: '18px', backgroundColor: '#A0A0A0', flexShrink: 0 }} />
      <span style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase' as const, letterSpacing: '0.25em', color: '#A0A0A0' }}>
        {text}
      </span>
      <div style={{ flex: 1, height: '1px', backgroundColor: '#222222' }} />
    </div>
  );
}

export default async function HomePage() {
  const data = await fetchPosts('esplanada-news', 1).catch(() => ({
    posts: [], total: 0, page: 1, totalPages: 1,
  }));

  const posts = data.posts;
  const hero    = posts[0];
  const col1    = posts[1];
  const col2a   = posts[2];
  const col2b   = posts[3];
  const breaking = posts.slice(4, 9);
  const grid     = posts.slice(9);

  if (posts.length === 0) {
    return (
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '96px 16px', textAlign: 'center' }}>
        <p style={{ color: '#555555', fontSize: '15px' }}>Nenhuma notícia disponível.</p>
      </div>
    );
  }

  return (
    <>
      {/* 1. HERO FULLWIDTH */}
      {hero && <ArticleCard post={hero} variant="hero" />}

      {/* 2. EM DESTAQUE */}
      {col1 && (
        <div style={{ backgroundColor: '#111111' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '48px 16px' }}>
            <SectionLabel text="Em Destaque" />
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2px', backgroundColor: '#222222' }}>
              {/* Coluna esquerda — card grande */}
              <div style={{ backgroundColor: '#111111' }}>
                <ArticleCard post={col1} variant="grid" />
              </div>
              {/* Coluna direita — 2 cards empilhados */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', backgroundColor: '#222222' }}>
                {col2a && (
                  <div style={{ flex: 1, backgroundColor: '#111111' }}>
                    <ArticleCard post={col2a} variant="grid" />
                  </div>
                )}
                {col2b && (
                  <div style={{ flex: 1, backgroundColor: '#111111' }}>
                    <ArticleCard post={col2b} variant="grid" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. ÚLTIMAS */}
      {breaking.length > 0 && (
        <div style={{ backgroundColor: '#0d0d0d' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '48px 16px' }}>
            <SectionLabel text="Últimas" />
            <div>
              {breaking.map((post, i) => (
                <ArticleCard key={post.id} post={post} variant="compact" index={i + 1} />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 4. MAIS NOTÍCIAS */}
      {grid.length > 0 && (
        <div style={{ backgroundColor: '#111111' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '48px 16px' }}>
            <SectionLabel text="Mais Notícias" />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2px', backgroundColor: '#222222', marginBottom: '32px' }}>
              {grid.map((post) => (
                <div key={post.id} style={{ backgroundColor: '#111111' }}>
                  <ArticleCard post={post} variant="grid" />
                </div>
              ))}
            </div>
            <LoadMoreButton portalSlug="esplanada-news" />
          </div>
        </div>
      )}
    </>
  );
}
