import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ArticleBody } from '@/components/content/ArticleBody';
import { ProductGrid } from '@/components/product/ProductGrid';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { AdSlot } from '@/components/ads/AdSlot';
import { AffiliateDisclosure } from '@/components/layout/AffiliateDisclosure';
import { getArticleBySlug, getArticles, getProducts } from '@/lib/data/repository';
import { formatDate, truncate } from '@/lib/utils';
import { isDemoMode, siteUrl } from '@/lib/env';

export const revalidate = 600;

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  if (!isDemoMode) return [];
  const articles = await getArticles();
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return { title: 'Conteúdo não encontrado' };

  const description = article.excerpt ?? truncate(article.content.replace(/\n/g, ' '), 158);

  return {
    title: article.title,
    description,
    alternates: { canonical: `/conteudos/${article.slug}` },
    openGraph: {
      type: 'article',
      title: article.title,
      description,
      url: `${siteUrl}/conteudos/${article.slug}`,
      publishedTime: article.published_at ?? undefined,
    },
  };
}

export default async function ArtigoPage({ params }: Params) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article || !article.is_published) notFound();

  const suggestions = await getProducts({ featured: true, limit: 4 });

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt ?? undefined,
    datePublished: article.published_at ?? undefined,
    author: { '@type': 'Organization', name: 'Vitrano' },
    publisher: {
      '@type': 'Organization',
      name: 'Vitrano',
      logo: { '@type': 'ImageObject', url: `${siteUrl}/brand/vitrano-logo.png` },
    },
    mainEntityOfPage: `${siteUrl}/conteudos/${article.slug}`,
  };

  return (
    <div className="container-vitrano py-10">
      <Breadcrumbs
        items={[{ label: 'Conteúdos', href: '/conteudos' }, { label: truncate(article.title, 48) }]}
      />

      <article className="mx-auto max-w-[720px]">
        <header className="mb-8">
          <p className="text-[11px] uppercase tracking-[0.14em] text-forest/45">
            {formatDate(article.published_at)} · {article.reading_minutes} min de leitura
          </p>
          <h1 className="mt-3 font-display text-[32px] font-semibold leading-[1.15] text-forest sm:text-[40px]">
            {article.title}
          </h1>
          {article.excerpt ? (
            <p className="mt-4 text-[17px] leading-relaxed text-graphite/70">{article.excerpt}</p>
          ) : null}
        </header>

        <AdSlot slotId={process.env.NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE_TOP} className="mb-10" />

        <ArticleBody content={article.content} />

        <div className="mt-10 border-t border-forest/10 pt-6">
          <AffiliateDisclosure />
        </div>

        <AdSlot slotId={process.env.NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE_BOTTOM} className="mt-10" />
      </article>

      {suggestions.length ? (
        <section className="pt-16">
          <SectionHeader eyebrow="Da vitrine" title="Produtos que combinam com esta leitura" href="/produtos" />
          <ProductGrid products={suggestions} />
        </section>
      ) : null}

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
    </div>
  );
}
