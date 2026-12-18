import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { CategoryPills } from '@/components/category/CategoryPills';
import { SortSelect } from '@/components/category/SortSelect';
import { ProductGrid } from '@/components/product/ProductGrid';
import { EmptyState } from '@/components/ui/EmptyState';
import { DemoNotice } from '@/components/ui/DemoNotice';
import { AffiliateDisclosure } from '@/components/layout/AffiliateDisclosure';
import { AdSlot } from '@/components/ads/AdSlot';
import { getCategories, getCategoryBySlug, getProducts } from '@/lib/data/repository';
import type { ProductSort } from '@/lib/types';
import { siteUrl } from '@/lib/env';

export const revalidate = 300;

type Params = { params: Promise<{ slug: string }>; searchParams: Promise<{ ordenar?: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) return { title: 'Categoria não encontrada' };

  const description =
    category.description ??
    `Produtos de ${category.name} selecionados pela Vitrano. Descubra aqui e finalize a compra na loja parceira.`;

  return {
    title: category.name,
    description,
    alternates: { canonical: `/categorias/${category.slug}` },
    openGraph: {
      title: `${category.name} · Vitrano`,
      description,
      url: `${siteUrl}/categorias/${category.slug}`,
    },
  };
}

export default async function CategoriaPage({ params, searchParams }: Params) {
  const { slug } = await params;
  const { ordenar } = await searchParams;
  const sort = (ordenar as ProductSort) ?? 'relevance';

  const category = await getCategoryBySlug(slug);
  if (!category || !category.is_active) notFound();

  const [categories, products] = await Promise.all([
    getCategories(),
    getProducts({ categorySlug: category.slug, sort }),
  ]);

  return (
    <div className="container-vitrano py-10">
      <Breadcrumbs items={[{ label: 'Vitrine', href: '/produtos' }, { label: category.name }]} />

      <header className="mb-8 max-w-2xl">
        <p className="eyebrow mb-2">Categoria</p>
        <h1 className="font-display text-[32px] font-semibold leading-tight text-forest sm:text-[40px]">
          {category.name}
        </h1>
        {category.description ? (
          <p className="mt-3 text-[15px] leading-relaxed text-graphite/70">{category.description}</p>
        ) : null}
      </header>

      <DemoNotice className="mb-8" />

      <div className="mb-8 flex flex-col gap-4 border-y border-forest/10 py-4 sm:flex-row sm:items-center sm:justify-between">
        <CategoryPills categories={categories} activeSlug={category.slug} />
        <SortSelect value={sort} />
      </div>

      {products.length ? (
        <>
          <ProductGrid products={products} priorityCount={4} />
          <div className="pt-12">
            <AdSlot
              slotId={process.env.NEXT_PUBLIC_ADSENSE_SLOT_CATEGORY}
              className="mx-auto max-w-3xl"
            />
          </div>
        </>
      ) : (
        <EmptyState
          title={`Ainda não há produtos em ${category.name}`}
          description="Cadastre produtos nesta categoria pelo painel administrativo para que apareçam aqui."
          actionLabel="Ver a vitrine completa"
          actionHref="/produtos"
        />
      )}

      <AffiliateDisclosure className="mt-12" />
    </div>
  );
}
