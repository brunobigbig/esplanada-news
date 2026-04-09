import Link from 'next/link';
import { capitalizeFirst } from '@/lib/supabase';
import type { Post } from '@/lib/supabase';

interface Props {
  posts: Post[];
}

export default function RelatedArticles({ posts }: Props) {
  if (posts.length === 0) return null;

  return (
    <aside className="bg-[#F7F7F7] border border-[#E0E0E0] p-6">
      <h3 className="text-[11px] font-body font-bold uppercase tracking-widest text-[#555555] mb-4 pb-3 border-b border-[#E0E0E0]">
        Leia também
      </h3>
      <div className="space-y-0 divide-y divide-[#E0E0E0]">
        {posts.map((post) => (
          <article key={post.id} className="py-4 first:pt-0 last:pb-0">
            <Link href={`/${post.slug}`} className="group block">
              {post.category && (
                <span className="text-[10px] font-body font-bold uppercase tracking-widest text-[#CC0000] block mb-1">
                  {capitalizeFirst(post.category)}
                </span>
              )}
              <h4 className="font-headline text-[15px] font-bold text-[#111111] leading-snug group-hover:underline decoration-[#111111] underline-offset-2">
                {post.title}
              </h4>
            </Link>
          </article>
        ))}
      </div>
    </aside>
  );
}
