import type { MetadataRoute } from 'next';
import { getArticles, getAllProductSlugs, getCategories } from '@/lib/data/repository';
import { siteUrl } from '@/lib/env';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [categories, products, articles] = await Promise.all([
    getCategories(),
    getAllProductSlugs(),
    getArticles(),
  ]);

  const staticRoutes = [
    { path: '', priority: 1, changeFrequency: 'daily' as const },
    { path: '/produtos', priority: 0.9, changeFrequency: 'daily' as const },
    { path: '/achadinhos', priority: 0.7, changeFrequency: 'weekly' as const },
    { path: '/conteudos', priority: 0.7, changeFrequency: 'weekly' as const },
    { path: '/sobre', priority: 0.4, changeFrequency: 'yearly' as const },
    { path: '/contato', priority: 0.4, changeFrequency: 'yearly' as const },
    { path: '/aviso-de-afiliados', priority: 0.4, changeFrequency: 'yearly' as const },
    { path: '/politica-de-privacidade', priority: 0.3, changeFrequency: 'yearly' as const },
    { path: '/politica-de-cookies', priority: 0.3, changeFrequency: 'yearly' as const },
    { path: '/termos-de-uso', priority: 0.3, changeFrequency: 'yearly' as const },
  ];

  const now = new Date();

  return [
    ...staticRoutes.map((route) => ({
      url: `${siteUrl}${route.path}`,
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...categories.map((category) => ({
      url: `${siteUrl}/categorias/${category.slug}`,
      lastModified: now,
      changeFrequency: 'daily' as const,
      priority: 0.8,
    })),
    ...products.map((product) => ({
      url: `${siteUrl}/produto/${product.slug}`,
      lastModified: product.updated_at ? new Date(product.updated_at) : now,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    })),
    ...articles.map((article) => ({
      url: `${siteUrl}/conteudos/${article.slug}`,
      lastModified: article.published_at ? new Date(article.published_at) : now,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ];
}
