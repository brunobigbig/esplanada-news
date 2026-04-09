import Link from 'next/link';
import Image from 'next/image';
import type { Post } from '@/lib/api';

function capitalizeFirst(str: string | null | undefined): string {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function CategoryPlaceholder({ category }: { category: string }) {
  const letter = category ? category.charAt(0).toUpperCase() : 'N';
  return (
    <div className='w-full h-full bg-[#F7F7F7] flex items-center justify-center'>
      <span className='font-headline font-bold text-[#E0E0E0]' style={{ fontSize: '5rem' }}>{letter}</span>
    </div>
  );
}

export default function HeroGrid({ posts }: { posts: Post[] }) {
  const [main, second, third, fourth] = posts;
  if (!main) return null;

  return (
    <section className='max-w-7xl mx-auto px-4 py-8'>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-0 md:divide-x md:divide-[#E0E0E0]'>

        <div className='md:col-span-2 md:pr-6 pb-6 md:pb-0 border-b border-[#E0E0E0] md:border-b-0'>
          <Link href={'/' + main.slug} className='group block'>
            <div className='relative w-full aspect-[16/9] bg-[#F7F7F7] overflow-hidden mb-4'>
              {main.imageUrl ? (
                <Image
                  src={main.imageUrl}
                  alt={main.title}
                  fill
                  priority
                  className='object-cover'
                  sizes='(max-width: 768px) 100vw, 66vw'
                />
              ) : (
                <CategoryPlaceholder category={main.category || ''} />
              )}
            </div>
            {main.category && (
              <span className='text-[11px] font-body font-bold uppercase tracking-widest text-[#CC0000] block mb-2'>
                {capitalizeFirst(main.category)}
              </span>
            )}
            <h2 className='font-headline text-[28px] md:text-[32px] font-bold text-[#111111] leading-tight group-hover:underline decoration-[#111111] underline-offset-2 mb-3'>
              {main.title}
            </h2>
            {main.excerpt && (
              <p className='text-[15px] text-[#555555] font-body leading-relaxed line-clamp-3'>
                {main.excerpt}
              </p>
            )}
          </Link>
        </div>

        <div className='md:pl-6 flex flex-col divide-y divide-[#E0E0E0]'>
          {second && (
            <div className='pb-5 pt-5 md:pt-0'>
              <Link href={'/' + second.slug} className='group block'>
                {second.category && (
                  <span className='text-[10px] font-body font-bold uppercase tracking-widest text-[#CC0000] block mb-1'>
                    {capitalizeFirst(second.category)}
                  </span>
                )}
                <h3 className='font-headline text-[18px] font-bold text-[#111111] leading-snug group-hover:underline decoration-[#111111] underline-offset-2'>
                  {second.title}
                </h3>
                {second.excerpt && (
                  <p className='text-[13px] text-[#555555] font-body leading-relaxed mt-1.5 line-clamp-2'>
                    {second.excerpt}
                  </p>
                )}
              </Link>
            </div>
          )}
          {third && (
            <div className='py-5'>
              <Link href={'/' + third.slug} className='group block'>
                {third.category && (
                  <span className='text-[10px] font-body font-bold uppercase tracking-widest text-[#CC0000] block mb-1'>
                    {capitalizeFirst(third.category)}
                  </span>
                )}
                <h3 className='font-headline text-[18px] font-bold text-[#111111] leading-snug group-hover:underline decoration-[#111111] underline-offset-2'>
                  {third.title}
                </h3>
                {third.excerpt && (
                  <p className='text-[13px] text-[#555555] font-body leading-relaxed mt-1.5 line-clamp-2'>
                    {third.excerpt}
                  </p>
                )}
              </Link>
            </div>
          )}
          {fourth && (
            <div className='pt-5'>
              <Link href={'/' + fourth.slug} className='group block'>
                {fourth.category && (
                  <span className='text-[10px] font-body font-bold uppercase tracking-widest text-[#CC0000] block mb-1'>
                    {capitalizeFirst(fourth.category)}
                  </span>
                )}
                <h3 className='font-headline text-[18px] font-bold text-[#111111] leading-snug group-hover:underline decoration-[#111111] underline-offset-2'>
                  {fourth.title}
                </h3>
              </Link>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
