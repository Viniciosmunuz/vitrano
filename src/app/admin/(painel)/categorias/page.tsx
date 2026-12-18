import Link from 'next/link';
import { Pencil, Trash2 } from 'lucide-react';
import { AdminDemoBanner, AdminPageHeader, SavedBanner } from '@/components/admin/AdminUI';
import { getAdminCategories } from '@/lib/data/repository';
import { deleteCategory, toggleCategoryActive } from '@/app/admin/actions';
import { isDemoMode } from '@/lib/env';

export const dynamic = 'force-dynamic';

export default async function AdminCategoriasPage({
  searchParams,
}: {
  searchParams: Promise<{ salvo?: string }>;
}) {
  const { salvo } = await searchParams;
  const categories = await getAdminCategories();

  return (
    <>
      <AdminPageHeader
        title="Categorias"
        description={`${categories.length} ${categories.length === 1 ? 'categoria cadastrada' : 'categorias cadastradas'}.`}
        action={{ href: '/admin/categorias/nova', label: 'Nova categoria' }}
      />

      <SavedBanner show={salvo === '1'} />
      <AdminDemoBanner />

      <div className="overflow-hidden rounded-card border border-forest/10 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-[13.5px]">
            <thead className="border-b border-forest/10 bg-cream/60">
              <tr className="text-[11px] uppercase tracking-[0.12em] text-forest/50">
                <th className="px-4 py-3 font-semibold">Categoria</th>
                <th className="px-4 py-3 font-semibold">Endereço</th>
                <th className="px-4 py-3 font-semibold">Ícone</th>
                <th className="px-4 py-3 font-semibold">Ordem</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 text-right font-semibold">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-forest/[0.07]">
              {categories.map((category) => (
                <tr key={category.id} className="transition-colors hover:bg-cream/40">
                  <td className="px-4 py-3">
                    <Link
                      href={`/admin/categorias/${category.id}`}
                      className="font-medium text-graphite hover:text-forest"
                    >
                      {category.name}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-graphite/50">/categorias/{category.slug}</td>
                  <td className="px-4 py-3 text-graphite/60">{category.icon ?? '—'}</td>
                  <td className="px-4 py-3 text-graphite/60">{category.display_order}</td>
                  <td className="px-4 py-3">
                    <form action={toggleCategoryActive} className="inline">
                      <input type="hidden" name="id" value={category.id} />
                      <input type="hidden" name="value" value={String(category.is_active)} />
                      <button
                        type="submit"
                        disabled={isDemoMode}
                        className={`rounded-[4px] px-2 py-[3px] text-[10px] font-semibold uppercase tracking-[0.1em] transition-colors disabled:cursor-not-allowed ${
                          category.is_active ? 'bg-forest text-cream' : 'bg-sage/70 text-forest/50'
                        }`}
                      >
                        {category.is_active ? 'Ativa' : 'Inativa'}
                      </button>
                    </form>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <Link
                        href={`/admin/categorias/${category.id}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] text-forest/60 transition-colors hover:bg-sage hover:text-forest"
                        aria-label={`Editar ${category.name}`}
                      >
                        <Pencil className="h-4 w-4" aria-hidden />
                      </Link>
                      <form action={deleteCategory} className="inline">
                        <input type="hidden" name="id" value={category.id} />
                        <button
                          type="submit"
                          disabled={isDemoMode}
                          aria-label={`Excluir ${category.name}`}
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

      <p className="mt-4 text-[12.5px] text-graphite/55">
        Excluir uma categoria não apaga os produtos: eles ficam sem categoria até serem reclassificados.
      </p>
    </>
  );
}
