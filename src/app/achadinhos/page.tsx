import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ProductGrid } from '@/components/product/ProductGrid';
import { EmptyState } from '@/components/ui/EmptyState';
import { DemoNotice } from '@/components/ui/DemoNotice';
import { SortSelect } from '@/components/category/SortSelect';
import { AffiliateDisclosure } from '@/components/layout/AffiliateDisclosure';
import { AdSlot } from '@/components/ads/AdSlot';
import { getProducts } from '@/lib/data/repository';
import type { ProductSort } from '@/lib/types';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Achadinhos',
  description:
    'Itens de baixo custo que resolvem um problema específico do dia a dia, selecionados pela Vitrano.',
  alternates: { canonical: '/achadinhos' },
};

export default async function AchadinhosPage({
  searchParams,
}: {
  searchParams: Promise<{ ordenar?: string }>;
}) {
  const { ordenar } = await searchParams;
  const sort = (ordenar as ProductSort) ?? 'relevance';
  const products = await getProducts({ finds: true, sort });

  return (
    <div className="container-vitrano py-10">
      <Breadcrumbs items={[{ label: 'Achadinhos' }]} />

      <header className="mb-8 max-w-2xl">
        <p className="eyebrow mb-2">Pequenos achados</p>
        <h1 className="font-display text-[32px] font-semibold leading-tight text-forest sm:text-[40px]">
          Achadinhos
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-graphite/70">
          Produtos simples, de preço baixo, que resolvem um incômodo específico. A lista é curta de
          propósito.
        </p>
      </header>

      <DemoNotice className="mb-8" />

      {products.length ? (
        <>
          <div className="mb-8 flex justify-end border-y border-forest/10 py-4">
            <SortSelect value={sort} />
          </div>
          <ProductGrid products={products} priorityCount={4} />
          <div className="pt-12">
            <AdSlot slotId={process.env.NEXT_PUBLIC_ADSENSE_SLOT_LISTING} className="mx-auto max-w-3xl" />
          </div>
        </>
      ) : (
        <EmptyState
          title="Nenhum achadinho por enquanto"
          description="Marque produtos como “achadinho” no painel administrativo para que apareçam nesta página."
          actionLabel="Ver a vitrine completa"
          actionHref="/produtos"
        />
      )}

      <AffiliateDisclosure className="mt-12" />
    </div>
  );
}
