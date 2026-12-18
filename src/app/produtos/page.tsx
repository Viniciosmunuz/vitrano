import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { CategoryPills } from '@/components/category/CategoryPills';
import { SortSelect } from '@/components/category/SortSelect';
import { ProductGrid } from '@/components/product/ProductGrid';
import { EmptyState } from '@/components/ui/EmptyState';
import { DemoNotice } from '@/components/ui/DemoNotice';
import { AffiliateDisclosure } from '@/components/layout/AffiliateDisclosure';
import { AdSlot } from '@/components/ads/AdSlot';
import { getCategories, getProducts } from '@/lib/data/repository';
import type { ProductSort } from '@/lib/types';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Vitrine completa',
  description:
    'Todos os produtos selecionados pela Vitrano, com filtro por categoria e ordenação por preço e desconto.',
  alternates: { canonical: '/produtos' },
};

export default async function ProdutosPage({
  searchParams,
}: {
  searchParams: Promise<{ ordenar?: string }>;
}) {
  const { ordenar } = await searchParams;
  const sort = (ordenar as ProductSort) ?? 'relevance';
  const [categories, products] = await Promise.all([getCategories(), getProducts({ sort })]);

  return (
    <div className="container-vitrano py-10">
      <Breadcrumbs items={[{ label: 'Vitrine' }]} />

      <header className="mb-8 max-w-2xl">
        <p className="eyebrow mb-2">Catálogo</p>
        <h1 className="font-display text-[32px] font-semibold leading-tight text-forest sm:text-[40px]">
          A vitrine completa
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-graphite/70">
          {products.length} {products.length === 1 ? 'produto selecionado' : 'produtos selecionados'}.
          Use os filtros para chegar mais rápido ao que procura.
        </p>
      </header>

      <DemoNotice className="mb-8" />

      <div className="mb-8 flex flex-col gap-4 border-y border-forest/10 py-4 sm:flex-row sm:items-center sm:justify-between">
        <CategoryPills categories={categories} />
        <SortSelect value={sort} />
      </div>

      {products.length ? (
        <>
          <ProductGrid products={products} priorityCount={4} />
          <div className="pt-12">
            <AdSlot
              slotId={process.env.NEXT_PUBLIC_ADSENSE_SLOT_LISTING}
              className="mx-auto max-w-3xl"
            />
          </div>
        </>
      ) : (
        <EmptyState
          title="Nenhum produto cadastrado ainda"
          description="Assim que produtos ativos forem cadastrados no painel, eles aparecem aqui."
          actionLabel="Voltar ao início"
          actionHref="/"
        />
      )}

      <AffiliateDisclosure className="mt-12" />
    </div>
  );
}
