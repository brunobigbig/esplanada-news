import Link from 'next/link';
import Image from 'next/image';
import { capitalizeFirst, slugifyCategory } from '@/lib/supabase';
import type { Post } from '@/lib/supabase';

interface Props {
  post: Post;
  showImage?: boolean;
}

function CategoryPlaceholder({ category }: { category: string }) {
  const letter = category ? category.charAt(0).toUpperCase() : 'N';
  return (
    <div className="w-full h-full bg-[#F7F7F7] flex items-center justify-center">
      <span className="text-4xl font-headline font-bold text-[#E0E0E0]">{letter}</span>
    </div>
  );
}

export default function ArticleCardSecondary({ post, showImage = false }: Props) {
  return (
    <article className="pb-4 border-b border-[#E0E0E0] last:border-0">
      <Link href={`/${post.slug}`} className="group block">
        {showImage && (
          <div className="relative w-full aspect-[4/3] mb-3 bg-[#F7F7F7] overflow-hidden">
            {post.featured_image_url ? (
              <Image
                src={post.featured_image_url}
                alt={post.featured_image_alt || post.title}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 300px"
                loading="lazy"
              />
            ) : (
              <CategoryPlaceholder category={post.category || ''} />
            )}
          </div>
        )}
        {post.category && (
          <span className="text-[10px] font-body font-bold uppercase tracking-widest text-[#CC0000] block mb-1">
            {capitalizeFirst(post.category)}
          </span>
        )}
        <h3 className="font-headline text-[18px] font-bold text-[#111111] leading-snug group-hover:underline decoration-[#111111] underline-offset-2">
          {post.title}
        </h3>
      </Link>
    </article>
  );
}
