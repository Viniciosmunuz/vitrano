import Link from 'next/link';
import { Pencil, Trash2 } from 'lucide-react';
import { AdminDemoBanner, AdminPageHeader, SavedBanner } from '@/components/admin/AdminUI';
import { getAdminBanners } from '@/lib/data/repository';
import { deleteBanner } from '@/app/admin/actions';
import { isDemoMode } from '@/lib/env';

export const dynamic = 'force-dynamic';

export default async function AdminBannersPage({
  searchParams,
}: {
  searchParams: Promise<{ salvo?: string }>;
}) {
  const { salvo } = await searchParams;
  const banners = await getAdminBanners();

  return (
    <>
      <AdminPageHeader
        title="Banners"
        description="O primeiro banner ativo é exibido no topo da página inicial."
        action={{ href: '/admin/banners/novo', label: 'Novo banner' }}
      />

      <SavedBanner show={salvo === '1'} />
      <AdminDemoBanner />

      {banners.length === 0 ? (
        <div className="rounded-card border border-dashed border-forest/20 bg-white px-6 py-14 text-center text-[15px] text-graphite/70">
          Nenhum banner cadastrado. A página inicial usa o texto padrão da marca.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {banners.map((banner) => (
            <article key={banner.id} className="rounded-card border border-forest/10 bg-white p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="font-display text-[18px] font-semibold text-forest">{banner.title}</h2>
                  {banner.subtitle ? (
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-graphite/65">{banner.subtitle}</p>
                  ) : null}
                </div>
                <span
                  className={`shrink-0 rounded-[4px] px-2 py-[3px] text-[10px] font-semibold uppercase tracking-[0.1em] ${
                    banner.is_active ? 'bg-forest text-cream' : 'bg-sage/70 text-forest/50'
                  }`}
                >
                  {banner.is_active ? 'Ativo' : 'Inativo'}
                </span>
              </div>

              <dl className="mt-4 space-y-1 text-[12.5px] text-graphite/55">
                <div className="flex gap-2">
                  <dt>Botão:</dt>
                  <dd>{banner.cta_label ?? '—'}</dd>
                </div>
                <div className="flex gap-2">
                  <dt>Link:</dt>
                  <dd className="truncate">{banner.link_url ?? '—'}</dd>
                </div>
                <div className="flex gap-2">
                  <dt>Ordem:</dt>
                  <dd>{banner.display_order}</dd>
                </div>
              </dl>

              <div className="mt-5 flex items-center gap-1">
                <Link
                  href={`/admin/banners/${banner.id}`}
                  className="inline-flex items-center gap-1.5 rounded-[6px] px-2 py-1.5 text-[13px] text-forest/70 transition-colors hover:bg-sage hover:text-forest"
                >
                  <Pencil className="h-3.5 w-3.5" aria-hidden />
                  Editar
                </Link>
                <form action={deleteBanner} className="inline">
                  <input type="hidden" name="id" value={banner.id} />
                  <button
                    type="submit"
                    disabled={isDemoMode}
                    className="inline-flex items-center gap-1.5 rounded-[6px] px-2 py-1.5 text-[13px] text-forest/60 transition-colors hover:bg-amber-soft hover:text-amber-deep disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden />
                    Excluir
                  </button>
                </form>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
