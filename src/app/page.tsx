import Link from 'next/link';
import { ArrowRight, BadgeCheck, Compass, ShieldCheck } from 'lucide-react';
import { Hero } from '@/components/layout/Hero';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ProductGrid } from '@/components/product/ProductGrid';
import { CategoryCard } from '@/components/category/CategoryCard';
import { AdSlot } from '@/components/ads/AdSlot';
import { DemoNotice } from '@/components/ui/DemoNotice';
import { AffiliateDisclosure } from '@/components/layout/AffiliateDisclosure';
import { EmptyState } from '@/components/ui/EmptyState';
import {
  getArticles,
  getBanners,
  getCategories,
  getPopularProducts,
  getProducts,
} from '@/lib/data/repository';
import { formatDate } from '@/lib/utils';

export const revalidate = 300;

const pillars = [
  {
    icon: Compass,
    title: 'Seleção manual',
    text: 'Cada item é escolhido e descrito à mão. Nada entra na vitrine por volume.',
  },
  {
    icon: BadgeCheck,
    title: 'Informação honesta',
    text: 'Desconto só aparece quando existe preço anterior. Não inventamos avaliações.',
  },
  {
    icon: ShieldCheck,
    title: 'Compra na loja parceira',
    text: 'A Vitrano não processa pagamentos: a transação acontece na plataforma de destino.',
  },
];

export default async function HomePage() {
  const [banners, categories, featured, finds, deals, popular, articles] = await Promise.all([
    getBanners(),
    getCategories(),
    getProducts({ featured: true, limit: 8 }),
    getProducts({ finds: true, limit: 4 }),
    getProducts({ deals: true, sort: 'discount', limit: 8 }),
    getPopularProducts(4),
    getArticles(3),
  ]);

  const hasCatalog = featured.length + deals.length + finds.length > 0;

  return (
    <>
      <Hero banner={banners[0]} />

      <div className="container-vitrano pt-10">
        <DemoNotice />
      </div>

      {/* Pilares */}
      <section className="container-vitrano pt-12">
        <ul className="grid gap-4 sm:grid-cols-3">
          {pillars.map((pillar) => (
            <li
              key={pillar.title}
              className="rounded-card border border-forest/10 bg-white px-5 py-5 shadow-card"
            >
              <pillar.icon className="mb-3 h-5 w-5 text-amber-deep" strokeWidth={1.6} aria-hidden />
              <h2 className="text-[15px] font-semibold text-forest">{pillar.title}</h2>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-graphite/65">{pillar.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Categorias */}
      {categories.length ? (
        <section className="container-vitrano pt-16">
          <SectionHeader
            eyebrow="Navegue por categoria"
            title="Categorias em destaque"
            description="Um recorte por tipo de produto, para encontrar o que você procura em poucos cliques."
            href="/produtos"
            linkLabel="Ver a vitrine completa"
          />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {categories.slice(0, 10).map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </section>
      ) : null}

      {!hasCatalog ? (
        <section className="container-vitrano pt-16">
          <EmptyState
            title="A vitrine ainda está sendo montada"
            description="Nenhum produto ativo foi encontrado. Cadastre produtos no painel administrativo para que eles apareçam aqui."
            actionLabel="Ir para o painel"
            actionHref="/admin"
          />
        </section>
      ) : null}

      {/* Produtos selecionados */}
      {featured.length ? (
        <section className="container-vitrano pt-16">
          <SectionHeader
            eyebrow="Seleção da casa"
            title="Produtos selecionados"
            description="O que escolhemos destacar nesta semana."
            href="/produtos"
          />
          <ProductGrid products={featured} priorityCount={4} />
        </section>
      ) : null}

      <div className="container-vitrano pt-14">
        <AdSlot slotId={process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME_TOP} className="mx-auto max-w-3xl" />
      </div>

      {/* Achadinhos */}
      {finds.length ? (
        <section className="container-vitrano pt-16">
          <div className="rounded-card border border-forest/10 bg-white p-6 shadow-card sm:p-9">
            <SectionHeader
              eyebrow="Pequenos achados"
              title="Achadinhos"
              description="Itens de baixo custo que resolvem um problema específico do dia a dia."
              href="/achadinhos"
            />
            <ProductGrid products={finds} />
          </div>
        </section>
      ) : null}

      {/* Ofertas */}
      {deals.length ? (
        <section className="container-vitrano pt-16">
          <SectionHeader
            eyebrow="Com preço anterior comprovado"
            title="Ofertas"
            description="Só listamos desconto quando há um preço anterior registrado no cadastro do produto."
            href="/categorias/ofertas"
          />
          <ProductGrid products={deals} />
        </section>
      ) : null}

      <div className="container-vitrano pt-14">
        <AdSlot slotId={process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME_MID} className="mx-auto max-w-3xl" />
      </div>

      {/* Populares */}
      {popular.length ? (
        <section className="container-vitrano pt-16">
          <SectionHeader
            eyebrow="Mais vistos"
            title="Produtos mais populares"
            description="Ordenados pelos cliques registrados no botão COMPRAR dentro da Vitrano."
            href="/produtos"
          />
          <ProductGrid products={popular} />
        </section>
      ) : null}

      {/* Conteúdos */}
      {articles.length ? (
        <section className="container-vitrano pt-16">
          <SectionHeader
            eyebrow="Para ler com calma"
            title="Conteúdos e recomendações"
            description="Guias curtos para escolher melhor antes de comprar."
            href="/conteudos"
          />
          <div className="grid gap-5 md:grid-cols-3">
            {articles.map((article) => (
              <article
                key={article.id}
                className="group flex flex-col rounded-card border border-forest/10 bg-white p-6 shadow-card transition-shadow duration-300 hover:shadow-lift"
              >
                <p className="text-[11px] uppercase tracking-[0.14em] text-forest/45">
                  {formatDate(article.published_at)} · {article.reading_minutes} min
                </p>
                <h3 className="mt-3 font-display text-[19px] font-semibold leading-snug text-forest">
                  <Link href={`/conteudos/${article.slug}`} className="transition-colors hover:text-amber-deep">
                    {article.title}
                  </Link>
                </h3>
                {article.excerpt ? (
                  <p className="mt-2.5 text-[14px] leading-relaxed text-graphite/70">{article.excerpt}</p>
                ) : null}
                <Link
                  href={`/conteudos/${article.slug}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-forest transition-colors group-hover:text-amber-deep"
                >
                  Ler o guia
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <section className="container-vitrano pt-16">
        <AffiliateDisclosure className="mx-auto max-w-3xl text-center" />
      </section>
    </>
  );
}
