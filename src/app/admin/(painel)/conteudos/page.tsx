import Link from 'next/link';
import { ExternalLink, Pencil, Plus, Trash2 } from 'lucide-react';
import { AdminDemoBanner, AdminPageHeader, SavedBanner } from '@/components/admin/AdminUI';
import { getAdminArticles } from '@/lib/data/repository';
import { deleteArticle, toggleArticlePublished } from '@/app/admin/actions';
import { isDemoMode } from '@/lib/env';
import { formatDate } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export default async function AdminConteudosPage({
  searchParams,
}: {
  searchParams: Promise<{ salvo?: string }>;
}) {
  const { salvo } = await searchParams;
  const articles = await getAdminArticles();

  return (
    <>
      <AdminPageHeader
        title="Conteúdos"
        description="Guias e recomendações publicados em /conteudos."
        action={{ href: '/admin/conteudos/novo', label: 'Novo conteúdo' }}
      />

      <SavedBanner show={salvo === '1'} />
      <AdminDemoBanner />

      {articles.length === 0 ? (
        <div className="rounded-card border border-dashed border-forest/20 bg-white px-6 py-16 text-center">
          <p className="text-[15px] text-graphite/70">Nenhum conteúdo criado ainda.</p>
          <Link href="/admin/conteudos/novo" className="btn-primary mt-5">
            <Plus className="h-4 w-4" aria-hidden />
            Escrever o primeiro
          </Link>
        </div>
      ) : (
        <div className="overflow-hidden rounded-card border border-forest/10 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-[13.5px]">
              <thead className="border-b border-forest/10 bg-cream/60">
                <tr className="text-[11px] uppercase tracking-[0.12em] text-forest/50">
                  <th className="px-4 py-3 font-semibold">Título</th>
                  <th className="px-4 py-3 font-semibold">Publicação</th>
                  <th className="px-4 py-3 font-semibold">Leitura</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 text-right font-semibold">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-forest/[0.07]">
                {articles.map((article) => (
                  <tr key={article.id} className="transition-colors hover:bg-cream/40">
                    <td className="px-4 py-3">
                      <Link
                        href={`/admin/conteudos/${article.id}`}
                        className="block max-w-[380px] truncate font-medium text-graphite hover:text-forest"
                      >
                        {article.title}
                      </Link>
                      <span className="block max-w-[380px] truncate text-[12px] text-graphite/45">
                        /conteudos/{article.slug}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-graphite/65">
                      {article.published_at ? formatDate(article.published_at) : '—'}
                    </td>
                    <td className="px-4 py-3 text-graphite/60">{article.reading_minutes} min</td>
                    <td className="px-4 py-3">
                      <form action={toggleArticlePublished} className="inline">
                        <input type="hidden" name="id" value={article.id} />
                        <input type="hidden" name="value" value={String(article.is_published)} />
                        <button
                          type="submit"
                          disabled={isDemoMode}
                          className={`rounded-[4px] px-2 py-[3px] text-[10px] font-semibold uppercase tracking-[0.1em] transition-colors disabled:cursor-not-allowed ${
                            article.is_published ? 'bg-forest text-cream' : 'bg-sage/70 text-forest/50'
                          }`}
                        >
                          {article.is_published ? 'Publicado' : 'Rascunho'}
                        </button>
                      </form>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1">
                        {article.is_published ? (
                          <Link
                            href={`/conteudos/${article.slug}`}
                            target="_blank"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] text-forest/60 transition-colors hover:bg-sage hover:text-forest"
                            aria-label={`Ver ${article.title} no site`}
                          >
                            <ExternalLink className="h-4 w-4" aria-hidden />
                          </Link>
                        ) : null}
                        <Link
                          href={`/admin/conteudos/${article.id}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] text-forest/60 transition-colors hover:bg-sage hover:text-forest"
                          aria-label={`Editar ${article.title}`}
                        >
                          <Pencil className="h-4 w-4" aria-hidden />
                        </Link>
                        <form action={deleteArticle} className="inline">
                          <input type="hidden" name="id" value={article.id} />
                          <button
                            type="submit"
                            disabled={isDemoMode}
                            aria-label={`Excluir ${article.title}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] text-forest/50 transition-colors hover:bg-amber-soft hover:text-amber-deep disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden />
                          </button>
                        </form>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
}
