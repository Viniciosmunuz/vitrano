import { isDemoMode } from '@/lib/env';
import { createSupabasePublicClient } from '@/lib/supabase/public';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import type { Article, Banner, Category, Product, ProductQuery } from '@/lib/types';
import { discountPercent, normalizeText } from '@/lib/utils';
import { demoArticles, demoBanners, demoCategories, demoProducts } from './demo';

const PRODUCT_SELECT =
  'id, name, slug, description, features, price, previous_price, image_url, gallery, affiliate_url, category_id, is_active, is_featured, is_deal, is_find, views, display_order, created_at, updated_at, category:categories(id, name, slug)';

type RawProduct = Omit<Product, 'category'> & {
  category: { id: string; name: string; slug: string }[] | { id: string; name: string; slug: string } | null;
};

function normalizeProduct(row: RawProduct): Product {
  const category = Array.isArray(row.category) ? (row.category[0] ?? null) : row.category;
  return {
    ...row,
    features: row.features ?? [],
    gallery: row.gallery ?? [],
    category,
  };
}

function sortProducts(list: Product[], sort: ProductQuery['sort']): Product[] {
  const items = [...list];
  switch (sort) {
    case 'price-asc':
      return items.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
    case 'price-desc':
      return items.sort((a, b) => (b.price ?? -Infinity) - (a.price ?? -Infinity));
    case 'discount':
      return items.sort(
        (a, b) =>
          (discountPercent(b.price, b.previous_price) ?? 0) -
          (discountPercent(a.price, a.previous_price) ?? 0),
      );
    case 'newest':
      return items.sort((a, b) => (b.created_at ?? '').localeCompare(a.created_at ?? ''));
    default:
      return items.sort((a, b) => a.display_order - b.display_order);
  }
}

function matchesSearch(product: Product, term: string): boolean {
  const haystack = normalizeText(
    `${product.name} ${product.description ?? ''} ${product.category?.name ?? ''}`,
  );
  return normalizeText(term)
    .split(' ')
    .filter(Boolean)
    .every((word) => haystack.includes(word));
}

/* ------------------------------------------------------------------ */
/* Categorias                                                          */
/* ------------------------------------------------------------------ */

export async function getCategories(options: { includeInactive?: boolean } = {}): Promise<Category[]> {
  if (isDemoMode) {
    return demoCategories
      .filter((c) => options.includeInactive || c.is_active)
      .sort((a, b) => a.display_order - b.display_order);
  }
  const supabase = createSupabasePublicClient();
  if (!supabase) return [];
  let query = supabase.from('categories').select('*').order('display_order', { ascending: true });
  if (!options.includeInactive) query = query.eq('is_active', true);
  const { data, error } = await query;
  if (error) {
    console.error('[vitrano] getCategories:', error.message);
    return [];
  }
  return (data ?? []) as Category[];
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  if (isDemoMode) return demoCategories.find((c) => c.slug === slug && c.is_active) ?? null;
  const supabase = createSupabasePublicClient();
  if (!supabase) return null;
  const { data } = await supabase.from('categories').select('*').eq('slug', slug).maybeSingle();
  return (data as Category) ?? null;
}

/* ------------------------------------------------------------------ */
/* Produtos                                                            */
/* ------------------------------------------------------------------ */

export async function getProducts(query: ProductQuery = {}): Promise<Product[]> {
  const { categorySlug, search, sort = 'relevance', featured, deals, finds, limit, excludeId } = query;

  if (isDemoMode) {
    let items = demoProducts.filter((p) => p.is_active);
    if (categorySlug && categorySlug !== 'ofertas') {
      items = items.filter((p) => p.category?.slug === categorySlug);
    }
    if (categorySlug === 'ofertas') items = items.filter((p) => p.is_deal);
    if (featured) items = items.filter((p) => p.is_featured);
    if (deals) items = items.filter((p) => p.is_deal);
    if (finds) items = items.filter((p) => p.is_find);
    if (excludeId) items = items.filter((p) => p.id !== excludeId);
    if (search) items = items.filter((p) => matchesSearch(p, search));
    items = sortProducts(items, sort);
    return limit ? items.slice(0, limit) : items;
  }

  const supabase = createSupabasePublicClient();
  if (!supabase) return [];

  let builder = supabase.from('products').select(PRODUCT_SELECT).eq('is_active', true);

  if (categorySlug && categorySlug !== 'ofertas') {
    const category = await getCategoryBySlug(categorySlug);
    if (!category) return [];
    builder = builder.eq('category_id', category.id);
  }
  if (categorySlug === 'ofertas' || deals) builder = builder.eq('is_deal', true);
  if (featured) builder = builder.eq('is_featured', true);
  if (finds) builder = builder.eq('is_find', true);
  if (excludeId) builder = builder.neq('id', excludeId);
  if (search) builder = builder.or(`name.ilike.%${search}%,description.ilike.%${search}%`);

  switch (sort) {
    case 'price-asc':
      builder = builder.order('price', { ascending: true, nullsFirst: false });
      break;
    case 'price-desc':
      builder = builder.order('price', { ascending: false, nullsFirst: false });
      break;
    case 'newest':
      builder = builder.order('created_at', { ascending: false });
      break;
    default:
      builder = builder.order('display_order', { ascending: true });
  }
  if (limit) builder = builder.limit(limit);

  const { data, error } = await builder;
  if (error) {
    console.error('[vitrano] getProducts:', error.message);
    return [];
  }
  const products = ((data ?? []) as unknown as RawProduct[]).map(normalizeProduct);
  return sort === 'discount' ? sortProducts(products, 'discount') : products;
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (isDemoMode) return demoProducts.find((p) => p.slug === slug && p.is_active) ?? null;
  const supabase = createSupabasePublicClient();
  if (!supabase) return null;
  const { data } = await supabase.from('products').select(PRODUCT_SELECT).eq('slug', slug).maybeSingle();
  if (!data) return null;
  return normalizeProduct(data as unknown as RawProduct);
}

export async function getRelatedProducts(product: Product, limit = 4): Promise<Product[]> {
  const sameCategory = await getProducts({
    categorySlug: product.category?.slug,
    excludeId: product.id,
    limit,
  });
  if (sameCategory.length >= limit) return sameCategory;
  const fill = await getProducts({ excludeId: product.id, limit: limit * 2 });
  const merged = [...sameCategory];
  for (const item of fill) {
    if (merged.length >= limit) break;
    if (!merged.some((p) => p.id === item.id)) merged.push(item);
  }
  return merged.slice(0, limit);
}

export async function getPopularProducts(limit = 8): Promise<Product[]> {
  if (isDemoMode) {
    return demoProducts
      .filter((p) => p.is_active)
      .slice()
      .sort((a, b) => b.views - a.views || a.display_order - b.display_order)
      .slice(0, limit);
  }
  const supabase = createSupabasePublicClient();
  if (!supabase) return [];
  const { data } = await supabase
    .from('products')
    .select(PRODUCT_SELECT)
    .eq('is_active', true)
    .order('views', { ascending: false })
    .limit(limit);
  return ((data ?? []) as unknown as RawProduct[]).map(normalizeProduct);
}

export async function getAllProductSlugs(): Promise<Array<{ slug: string; updated_at?: string }>> {
  if (isDemoMode) return demoProducts.map((p) => ({ slug: p.slug, updated_at: p.created_at }));
  const supabase = createSupabasePublicClient();
  if (!supabase) return [];
  const { data } = await supabase.from('products').select('slug, updated_at').eq('is_active', true);
  return (data ?? []) as Array<{ slug: string; updated_at?: string }>;
}

/* ------------------------------------------------------------------ */
/* Banners                                                             */
/* ------------------------------------------------------------------ */

export async function getBanners(): Promise<Banner[]> {
  if (isDemoMode) return demoBanners.filter((b) => b.is_active);
  const supabase = createSupabasePublicClient();
  if (!supabase) return [];
  const { data } = await supabase
    .from('banners')
    .select('*')
    .eq('is_active', true)
    .order('display_order', { ascending: true });
  return (data ?? []) as Banner[];
}

/* ------------------------------------------------------------------ */
/* Artigos                                                             */
/* ------------------------------------------------------------------ */

export async function getArticles(limit?: number): Promise<Article[]> {
  if (isDemoMode) {
    const items = demoArticles.filter((a) => a.is_published);
    return limit ? items.slice(0, limit) : items;
  }
  const supabase = createSupabasePublicClient();
  if (!supabase) return [];
  let builder = supabase
    .from('articles')
    .select('*')
    .eq('is_published', true)
    .order('published_at', { ascending: false });
  if (limit) builder = builder.limit(limit);
  const { data } = await builder;
  return (data ?? []) as Article[];
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  if (isDemoMode) return demoArticles.find((a) => a.slug === slug && a.is_published) ?? null;
  const supabase = createSupabasePublicClient();
  if (!supabase) return null;
  const { data } = await supabase.from('articles').select('*').eq('slug', slug).maybeSingle();
  return (data as Article) ?? null;
}

/* ------------------------------------------------------------------ */
/* Painel administrativo                                               */
/* ------------------------------------------------------------------ */

export type AdminStats = {
  totalProducts: number;
  activeProducts: number;
  inactiveProducts: number;
  featuredProducts: number;
  totalCategories: number;
  activeCategories: number;
  totalArticles: number;
};

export async function getAdminStats(): Promise<AdminStats> {
  if (isDemoMode) {
    return {
      totalProducts: demoProducts.length,
      activeProducts: demoProducts.filter((p) => p.is_active).length,
      inactiveProducts: demoProducts.filter((p) => !p.is_active).length,
      featuredProducts: demoProducts.filter((p) => p.is_featured).length,
      totalCategories: demoCategories.length,
      activeCategories: demoCategories.filter((c) => c.is_active).length,
      totalArticles: demoArticles.length,
    };
  }
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return {
      totalProducts: 0, activeProducts: 0, inactiveProducts: 0, featuredProducts: 0,
      totalCategories: 0, activeCategories: 0, totalArticles: 0,
    };
  }
  const count = async (table: string) => {
    const { count: total } = await supabase.from(table).select('*', { count: 'exact', head: true });
    return total ?? 0;
  };
  const [totalProducts, totalCategories, totalArticles] = await Promise.all([
    count('products'),
    count('categories'),
    count('articles'),
  ]);
  const { count: activeProducts } = await supabase
    .from('products').select('*', { count: 'exact', head: true }).eq('is_active', true);
  const { count: featuredProducts } = await supabase
    .from('products').select('*', { count: 'exact', head: true }).eq('is_featured', true);
  const { count: activeCategories } = await supabase
    .from('categories').select('*', { count: 'exact', head: true }).eq('is_active', true);

  return {
    totalProducts,
    activeProducts: activeProducts ?? 0,
    inactiveProducts: totalProducts - (activeProducts ?? 0),
    featuredProducts: featuredProducts ?? 0,
    totalCategories,
    activeCategories: activeCategories ?? 0,
    totalArticles,
  };
}

export async function getAdminProducts(): Promise<Product[]> {
  if (isDemoMode) return demoProducts;
  const supabase = await createSupabaseServerClient();
  if (!supabase) return [];
  const { data } = await supabase
    .from('products')
    .select(PRODUCT_SELECT)
    .order('display_order', { ascending: true });
  return ((data ?? []) as unknown as RawProduct[]).map(normalizeProduct);
}

export async function getAdminProductById(id: string): Promise<Product | null> {
  if (isDemoMode) return demoProducts.find((p) => p.id === id) ?? null;
  const supabase = await createSupabaseServerClient();
  if (!supabase) return null;
  const { data } = await supabase.from('products').select(PRODUCT_SELECT).eq('id', id).maybeSingle();
  if (!data) return null;
  return normalizeProduct(data as unknown as RawProduct);
}

export async function getAdminCategories(): Promise<Category[]> {
  return getCategories({ includeInactive: true });
}

export async function getAdminCategoryById(id: string): Promise<Category | null> {
  if (isDemoMode) return demoCategories.find((c) => c.id === id) ?? null;
  const supabase = await createSupabaseServerClient();
  if (!supabase) return null;
  const { data } = await supabase.from('categories').select('*').eq('id', id).maybeSingle();
  return (data as Category) ?? null;
}

export async function getAdminBanners(): Promise<Banner[]> {
  if (isDemoMode) return demoBanners;
  const supabase = await createSupabaseServerClient();
  if (!supabase) return [];
  const { data } = await supabase.from('banners').select('*').order('display_order', { ascending: true });
  return (data ?? []) as Banner[];
}

export async function getAdminBannerById(id: string): Promise<Banner | null> {
  if (isDemoMode) return demoBanners.find((b) => b.id === id) ?? null;
  const supabase = await createSupabaseServerClient();
  if (!supabase) return null;
  const { data } = await supabase.from('banners').select('*').eq('id', id).maybeSingle();
  return (data as Banner) ?? null;
}

export async function getAdminArticles(): Promise<Article[]> {
  if (isDemoMode) return demoArticles;
  const supabase = await createSupabaseServerClient();
  if (!supabase) return [];
  const { data } = await supabase
    .from('articles')
    .select('*')
    .order('published_at', { ascending: false, nullsFirst: true });
  return (data ?? []) as Article[];
}

export async function getAdminArticleById(id: string): Promise<Article | null> {
  if (isDemoMode) return demoArticles.find((a) => a.id === id) ?? null;
  const supabase = await createSupabaseServerClient();
  if (!supabase) return null;
  const { data } = await supabase.from('articles').select('*').eq('id', id).maybeSingle();
  return (data as Article) ?? null;
}
