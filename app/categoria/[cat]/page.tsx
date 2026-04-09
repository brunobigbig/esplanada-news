import type { Metadata } from 'next';
import Link from 'next/link';
import { fetchPostsByCategory } from '@/lib/api';
import ArticleCard from '@/components/ArticleCard';

export const dynamic = 'force-dynamic';
interface Props { params: Promise<{ cat: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { cat } = await params;
  return { title: cat.charAt(0).toUpperCase() + cat.slice(1) + ' | Esplanada News' };
}

export default async function CategoryPage({ params }: Props) {
  const { cat } = await params;
  const label = cat.charAt(0).toUpperCase() + cat.slice(1);
  const data = await fetchPostsByCategory('esplanada-news', cat).catch(() => ({ posts: [] }));
  const posts = data.posts;
  return (
    <div className='max-w-7xl mx-auto px-4 py-8'>
      <nav className='flex items-center gap-2 text-[12px] mb-6' style={{color:'#555555'}}>
        <Link href='/' className='hover:text-[#F5A623]'>Início</Link>
        <span>›</span>
        <span style={{color:'#F5A623'}}>{label}</span>
      </nav>
      <div className='mb-8'>
        <span className='text-[11px] font-bold uppercase tracking-wider block mb-2' style={{color:'#F5A623'}}>Editoria</span>
        <h1 className='font-bold text-[32px] text-white'>{label}</h1>
        <div className='mt-4' style={{height:'2px', backgroundColor:'#F5A623'}} />
      </div>
      {posts.length === 0 ? (
        <p style={{color:'#999999'}}>Nenhum artigo encontrado.</p>
      ) : (
        <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
          {posts.map(post => <ArticleCard key={post.id} post={post} />)}
        </div>
      )}
    </div>
  );
}