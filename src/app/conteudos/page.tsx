import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { EmptyState } from '@/components/ui/EmptyState';
import { AdSlot } from '@/components/ads/AdSlot';
import { getArticles } from '@/lib/data/repository';
import { formatDate } from '@/lib/utils';

export const revalidate = 600;

export const metadata: Metadata = {
  title: 'Conteúdos',
  description:
    'Guias curtos e recomendações da Vitrano para escolher melhor antes de comprar: casa, cozinha, mesa de trabalho e presentes.',
  alternates: { canonical: '/conteudos' },
};

export default async function ConteudosPage() {
  const articles = await getArticles();

  return (
    <div className="container-vitrano py-10">
      <Breadcrumbs items={[{ label: 'Conteúdos' }]} />

      <header className="mb-10 max-w-2xl">
        <p className="eyebrow mb-2">Para ler com calma</p>
        <h1 className="font-display text-[32px] font-semibold leading-tight text-forest sm:text-[40px]">
          Conteúdos e recomendações
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-graphite/70">
          Textos curtos sobre como escolher, o que observar antes de comprar e o que costuma valer o
          investimento.
        </p>
      </header>

      {articles.length ? (
        <>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <article
                key={article.id}
                className="group flex flex-col rounded-card border border-forest/10 bg-white p-6 shadow-card transition-shadow duration-300 hover:shadow-lift"
              >
                <p className="text-[11px] uppercase tracking-[0.14em] text-forest/45">
                  {formatDate(article.published_at)} · {article.reading_minutes} min de leitura
                </p>
                <h2 className="mt-3 font-display text-[20px] font-semibold leading-snug text-forest">
                  <Link href={`/conteudos/${article.slug}`} className="transition-colors hover:text-amber-deep">
                    {article.title}
                  </Link>
                </h2>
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
          <div className="pt-12">
            <AdSlot slotId={process.env.NEXT_PUBLIC_ADSENSE_SLOT_CONTENT} className="mx-auto max-w-3xl" />
          </div>
        </>
      ) : (
        <EmptyState
          title="Nenhum conteúdo publicado ainda"
          description="Os artigos publicados no painel aparecem aqui."
          actionLabel="Ver a vitrine"
          actionHref="/produtos"
        />
      )}
    </div>
  );
}
