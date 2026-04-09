import { fetchPosts } from '@/lib/api';

export default async function sitemap() {
  const data = await fetchPosts('esplanada-news', 1).catch(() => ({ posts: [] }));

  return [
    { url: 'https://esplanadanews.com', lastModified: new Date() },
    { url: 'https://esplanadanews.com/sobre', lastModified: new Date() },
    { url: 'https://esplanadanews.com/contato', lastModified: new Date() },
    { url: 'https://esplanadanews.com/categoria/politica', lastModified: new Date() },
    { url: 'https://esplanadanews.com/categoria/poder', lastModified: new Date() },
    { url: 'https://esplanadanews.com/categoria/governo', lastModified: new Date() },
    { url: 'https://esplanadanews.com/categoria/economia', lastModified: new Date() },
    { url: 'https://esplanadanews.com/categoria/seguranca', lastModified: new Date() },
    ...data.posts.map((p) => ({
      url: `https://esplanadanews.com/${p.slug}`,
      lastModified: new Date(p.publishedAt || p.createdAt || ''),
    })),
  ];
}
