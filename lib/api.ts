const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  'https://orm-as-a-service-backend-production.up.railway.app';

export interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  imageUrl?: string;
  category: string;
  author: string;
  publishedAt?: string;
  createdAt?: string;
  // Optional fields that may be returned by the API
  tags?: string[];
  sources?: { name: string; url: string }[];
  metaTitle?: string;
  metaDescription?: string;
}

export interface PostsResponse {
  posts: Post[];
  total: number;
  page: number;
  totalPages: number;
}

export interface Category {
  name: string;
  slug: string;
  count?: number;
}

// Raw snake_case shape returned by Supabase via the public API
interface RawPost {
  id: string;
  title?: string;
  slug?: string;
  content?: string;
  meta_title?: string;
  meta_description?: string;
  featured_image_url?: string;
  featured_image_alt?: string;
  category?: string;
  author?: string;
  published_at?: string;
  created_at?: string;
  keywords?: string[];
  sources_list?: { name: string; url: string }[];
  [key: string]: unknown;
}

// Shape returned by the list/search/category endpoints
interface ApiPostsResponse {
  data: RawPost[];
  meta: {
    total: number;
    page: number;
    limit: number;
    pages: number;
  };
}

/**
 * Fixes common mojibake (UTF-8 bytes misread as Latin-1) for Portuguese text.
 * Also normalises some Windows-1252 / mis-encoded sequences.
 * Finally applies word-level patches for common truncation from U+FFFD removal.
 */
export function cleanText(str: string | null | undefined): string {
  if (!str) return str ?? '';
  // Remove replacement character U+FFFD
  let text = str.replace(/\ufffd/g, '');
  text = text
    // UTF-8 as Latin-1 — two-byte sequences for accented chars
    .replace(/Ã£/g, 'ã').replace(/Ãµ/g, 'õ')
    .replace(/Ã¡/g, 'á').replace(/Ã©/g, 'é').replace(/Ã­/g, 'í')
    .replace(/Ã³/g, 'ó').replace(/Ãº/g, 'ú')
    .replace(/Ã¢/g, 'â').replace(/Ãª/g, 'ê').replace(/Ã´/g, 'ô')
    .replace(/Ã§/g, 'ç').replace(/Ã /g, 'à').replace(/Ã¼/g, 'ü')
    // Uppercase variants
    .replace(/Ã\u0083/g, 'Ã').replace(/Ã\u0095/g, 'Õ')
    .replace(/Ã\u0081/g, 'Á').replace(/Ã\u0089/g, 'É').replace(/Ã\u008d/g, 'Í')
    .replace(/Ã\u0093/g, 'Ó').replace(/Ã\u009a/g, 'Ú')
    .replace(/Ã\u0082/g, 'Â').replace(/Ã\u008a/g, 'Ê').replace(/Ã\u0094/g, 'Ô')
    .replace(/Ã\u0087/g, 'Ç')
    // Dangling Â before non-breaking space / degree
    .replace(/Â°/g, '°').replace(/Â·/g, '·').replace(/Â«/g, '«').replace(/Â»/g, '»')
    .replace(/â€œ/g, '"').replace(/â€\u009d/g, '"').replace(/â€™/g, "'")
    .replace(/â€"/g, '–').replace(/â€"/g, '—');

  // Word-level patches: common Portuguese words truncated by U+FFFD removal.
  // Pattern: the accented character was lost, leaving a consonant cluster.
  text = text
    // ---- nouns / adjectives ----
    .replace(/\bbnus\b/gi, 'bônus')
    .replace(/\bdiscusso\b/gi, 'discussão')
    .replace(/\bTransferncia\b/g, 'Transferência')
    .replace(/\btransferncia\b/g, 'transferência')
    .replace(/\bcrticos\b/gi, 'críticos')
    .replace(/\bcrtica\b/gi, 'crítica')
    .replace(/\bcrtico\b/gi, 'crítico')
    .replace(/\beleio\b/gi, 'eleição')
    .replace(/\beleis\b/gi, 'eleições')
    .replace(/\bdeciso\b/gi, 'decisão')
    .replace(/\bopero\b/gi, 'operação')
    .replace(/\boperaes\b/gi, 'operações')
    .replace(/\brelao\b/gi, 'relação')
    .replace(/\bsoluo\b/gi, 'solução')
    .replace(/\bfuno\b/gi, 'função')
    .replace(/\bsituao\b/gi, 'situação')
    .replace(/\bvotao\b/gi, 'votação')
    .replace(/\bconvocao\b/gi, 'convocação')
    .replace(/\bacusao\b/gi, 'acusação')
    .replace(/\bprisao\b/gi, 'prisão')
    .replace(/\bgesto\b/gi, 'gestão')
    .replace(/\bprestao\b/gi, 'prestação')
    .replace(/\bcontratao\b/gi, 'contratação')
    .replace(/\binvestigao\b/gi, 'investigação')
    .replace(/\bnegociao\b/gi, 'negociação')
    .replace(/\bpopulao\b/gi, 'população')
    .replace(/\binformao\b/gi, 'informação')
    .replace(/\binstituio\b/gi, 'instituição')
    .replace(/\bcomunicao\b/gi, 'comunicação')
    .replace(/\borganizao\b/gi, 'organização')
    .replace(/\bparticipao\b/gi, 'participação')
    .replace(/\bapresentao\b/gi, 'apresentação')
    .replace(/\bcontribuio\b/gi, 'contribuição')
    .replace(/\bdestituio\b/gi, 'destituição')
    .replace(/\bpromoo\b/gi, 'promoção')
    .replace(/\bcomisso\b/gi, 'comissão')
    .replace(/\bpermisso\b/gi, 'permissão')
    .replace(/\bpresso\b/gi, 'pressão')
    .replace(/\bsesso\b/gi, 'sessão')
    .replace(/\bverso\b/gi, 'versão')
    .replace(/\bexpanso\b/gi, 'expansão')
    .replace(/\bexcluso\b/gi, 'exclusão')
    .replace(/\binclusao\b/gi, 'inclusão')
    .replace(/\bdivulgao\b/gi, 'divulgação')
    // ---- proper names (common in Brazilian political news) ----
    .replace(/\bFlvio\b/g, 'Flávio')
    .replace(/\bMrcio\b/g, 'Márcio')
    .replace(/\bMrcia\b/g, 'Márcia')
    .replace(/\bLcio\b/g, 'Lúcio')
    .replace(/\bFbio\b/g, 'Fábio')
    .replace(/\bCssio\b/g, 'Cássio')
    .replace(/\bClio\b/g, 'Célio')
    .replace(/\bRgis\b/g, 'Régis')
    .replace(/\bTrcio\b/g, 'Tércio')
    .replace(/\bTrcia\b/g, 'Tércia');

  return text;
}

/**
 * Scores the encoding quality of a title (0 = broken, 1 = clean).
 * Words of 5+ chars with fewer than 2 vowels are flagged as truncated.
 * Returns a ratio: (good long words) / (total long words). 1.0 if no long words.
 */
export function titleQualityScore(title: string | null | undefined): number {
  if (!title || title.length < 5) return 1;
  const vowels = /[aeiouáéíóúâêîôûãõàüAEIOUÁÉÍÓÚÂÊÎÔÛÃÕÀÜ]/g;
  const words = title.split(/\s+/).filter((w) => w.replace(/\W/g, '').length >= 5);
  if (words.length === 0) return 1;
  const good = words.filter((w) => (w.match(vowels) ?? []).length >= 2).length;
  return good / words.length;
}

/** Maps Supabase snake_case row to the camelCase Post interface */
function mapRawPost(raw: RawPost): Post {
  return {
    id: raw.id,
    title: raw.title ?? '',
    slug: raw.slug ?? '',
    excerpt: raw.meta_description ?? '',
    content: raw.content ?? '',
    imageUrl: raw.featured_image_url,
    category: raw.category || 'Geral',
    author: raw.author || '',
    publishedAt: raw.published_at,
    createdAt: raw.created_at,
    tags: raw.keywords,
    sources: raw.sources_list,
    metaTitle: raw.meta_title,
    metaDescription: raw.meta_description,
  };
}

function cleanPost(post: Post): Post {
  return {
    ...post,
    title: cleanText(post.title),
    excerpt: cleanText(post.excerpt),
    content: cleanText(post.content),
    metaTitle: cleanText(post.metaTitle),
    metaDescription: cleanText(post.metaDescription),
  };
}

async function apiFetch<T>(path: string): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, { cache: 'no-store' });
  if (!res.ok) {
    throw new Error(`API error ${res.status}: ${path}`);
  }
  return res.json() as Promise<T>;
}

function normalizePostsResponse(raw: ApiPostsResponse): PostsResponse {
  return {
    posts: (raw?.data ?? []).map((r) => cleanPost(mapRawPost(r))),
    total: raw?.meta?.total ?? 0,
    page: raw?.meta?.page ?? 1,
    totalPages: raw?.meta?.pages ?? 1,
  };
}

export async function fetchPosts(
  slug: string,
  page = 1
): Promise<PostsResponse> {
  const raw = await apiFetch<ApiPostsResponse>(
    `/api/public/portals/${slug}/posts?page=${page}`
  );
  return normalizePostsResponse(raw);
}

export async function fetchPost(slug: string, postSlug: string): Promise<Post> {
  // Single post endpoint returns the raw row directly (no data wrapper)
  const raw = await apiFetch<RawPost>(`/api/public/portals/${slug}/posts/${postSlug}`);
  return cleanPost(mapRawPost(raw));
}

export async function fetchCategories(slug: string): Promise<Category[]> {
  // API returns { data: string[] } — normalize to Category[]
  const raw = await apiFetch<{ data: string[] } | Category[] | string[]>(
    `/api/public/portals/${slug}/categories`
  );

  // { data: [...] }
  if (raw && !Array.isArray(raw) && 'data' in raw) {
    const names: string[] = (raw as { data: string[] }).data ?? [];
    return names.map((name) => ({
      name,
      slug: name
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/\s+/g, '-'),
    }));
  }

  // Already an array — may be string[] or Category[]
  if (Array.isArray(raw)) {
    return (raw as Array<string | Category>).map((item) =>
      typeof item === 'string'
        ? {
            name: item,
            slug: item
              .toLowerCase()
              .normalize('NFD')
              .replace(/[\u0300-\u036f]/g, '')
              .replace(/\s+/g, '-'),
          }
        : item
    );
  }

  return [];
}

export async function fetchPostsByCategory(
  slug: string,
  category: string,
  page = 1
): Promise<PostsResponse> {
  const raw = await apiFetch<ApiPostsResponse>(
    `/api/public/portals/${slug}/posts/category/${category}?page=${page}`
  );
  return normalizePostsResponse(raw);
}

export async function searchPosts(
  slug: string,
  q: string
): Promise<PostsResponse> {
  const raw = await apiFetch<ApiPostsResponse>(
    `/api/public/portals/${slug}/posts/search?q=${encodeURIComponent(q)}`
  );
  return normalizePostsResponse(raw);
}
