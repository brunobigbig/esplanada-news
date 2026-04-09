import Link from 'next/link';
import { capitalizeFirst, slugifyCategory } from '@/lib/supabase';

interface Props {
  categories: string[];
  current?: string;
}

export default function CategoryFilter({ categories, current }: Props) {
  if (categories.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2 mb-6">
      <Link
        href="/"
        className={`text-[12px] font-body font-semibold uppercase tracking-widest px-3 py-1.5 border transition-colors ${
          !current
            ? 'bg-[#111111] text-white border-[#111111]'
            : 'bg-white text-[#555555] border-[#E0E0E0] hover:border-[#111111] hover:text-[#111111]'
        }`}
      >
        Todas
      </Link>
      {categories.map((cat) => {
        const slug = slugifyCategory(cat);
        const isActive = current === slug;
        return (
          <Link
            key={cat}
            href={`/categoria/${slug}`}
            className={`text-[12px] font-body font-semibold uppercase tracking-widest px-3 py-1.5 border transition-colors ${
              isActive
                ? 'bg-[#CC0000] text-white border-[#CC0000]'
                : 'bg-white text-[#555555] border-[#E0E0E0] hover:border-[#CC0000] hover:text-[#CC0000]'
            }`}
          >
            {capitalizeFirst(cat)}
          </Link>
        );
      })}
    </div>
  );
}
