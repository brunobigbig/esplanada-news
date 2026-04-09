import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Post {
  id: string;
  external_content_id?: string;
  title: string;
  slug: string;
  content?: string;
  excerpt?: string;
  meta_title?: string;
  meta_description?: string;
  featured_image_url?: string;
  featured_image_alt?: string;
  sources_list?: string[];
  keywords?: string[];
  author?: string;
  category?: string;
  status: string;
  published_at: string;
  created_at: string;
  author_name?: string;
  author_role?: string;
  author_url?: string;
}

export function readingTime(content: string | undefined | null): number {
  if (!content) return 1;
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function formatDate(dateStr: string | undefined | null): string {
  if (!dateStr) return '';
  const normalized = dateStr.replace(' ', 'T');
  return new Intl.DateTimeFormat('pt-BR', { dateStyle: 'long' }).format(new Date(normalized));
}

export function formatDateShort(dateStr: string | undefined | null): string {
  if (!dateStr) return '';
  const normalized = dateStr.replace(' ', 'T');
  return new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(normalized));
}

export function capitalizeFirst(str: string | undefined | null): string {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function slugifyCategory(cat: string | null | undefined): string {
  return (cat ?? 'geral')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, '-');
}
