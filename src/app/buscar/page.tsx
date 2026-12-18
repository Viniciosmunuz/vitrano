import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { SearchBar } from '@/components/search/SearchBar';
import { SortSelect } from '@/components/category/SortSelect';
import { ProductGrid } from '@/components/product/ProductGrid';
import { EmptyState } from '@/components/ui/EmptyState';
import { CategoryPills } from '@/components/category/CategoryPills';
import { AffiliateDisclosure } from '@/components/layout/AffiliateDisclosure';
import { getCategories, getProducts } from '@/lib/data/repository';
import type { ProductSort } from '@/lib/types';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Busca',
  description: 'Busque produtos dentro da vitrine da Vitrano.',
  robots: { index: false, follow: true },
};

export default async function BuscarPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; ordenar?: string }>;
}) {
  const { q = '', ordenar } = await searchParams;
  const term = q.trim();
  const sort = (ordenar as ProductSort) ?? 'relevance';

  const [categories, products] = await Promise.all([
    getCategories(),
    term ? getProducts({ search: term, sort }) : Promise.resolve([]),
  ]);

  return (
    <div className="container-vitrano py-10">
      <Breadcrumbs items={[{ label: 'Busca' }]} />

      <header className="mb-8 max-w-2xl">
        <h1 className="font-display text-[30px] font-semibold leading-tight text-forest sm:text-[38px]">
          {term ? `Resultados para “${term}”` : 'Buscar na vitrine'}
        </h1>
        <p className="mt-3 text-[15px] text-graphite/70">
          {term
            ? `${products.length} ${products.length === 1 ? 'produto encontrado' : 'produtos encontrados'}.`
            : 'Digite o que você procura — nome do produto, categoria ou uma palavra da descrição.'}
        </p>
        <div className="mt-5 max-w-xl">
          <SearchBar defaultValue={term} autoFocus={!term} />
        </div>
      </header>

      {term && products.length ? (
        <>
          <div className="mb-8 flex flex-col gap-4 border-y border-forest/10 py-4 sm:flex-row sm:items-center sm:justify-between">
            <CategoryPills categories={categories} />
            <SortSelect value={sort} />
          </div>
          <ProductGrid products={products} priorityCount={4} />
          <AffiliateDisclosure className="mt-12" />
        </>
      ) : null}

      {term && !products.length ? (
        <EmptyState
          title="Nada encontrado para esta busca"
          description="Tente uma palavra mais curta, verifique a grafia ou navegue pelas categorias."
          actionLabel="Ver a vitrine completa"
          actionHref="/produtos"
        />
      ) : null}

      {!term ? (
        <section className="mt-4">
          <p className="eyebrow mb-3">Ou navegue por categoria</p>
          <CategoryPills categories={categories} />
        </section>
      ) : null}
    </div>
  );
}
