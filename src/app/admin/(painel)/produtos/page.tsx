import Link from 'next/link';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { AdminDemoBanner, AdminPageHeader, SavedBanner } from '@/components/admin/AdminUI';
import { getAdminProducts } from '@/lib/data/repository';
import { deleteProduct, toggleProductField } from '@/app/admin/actions';
import { isDemoMode } from '@/lib/env';
import { formatPrice } from '@/lib/utils';
import { ProductImage } from '@/components/product/ProductImage';

export const dynamic = 'force-dynamic';

function FlagButton({
  id,
  field,
  value,
  label,
}: {
  id: string;
  field: string;
  value: boolean;
  label: string;
}) {
  return (
    <form action={toggleProductField} className="inline">
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="field" value={field} />
      <input type="hidden" name="value" value={String(value)} />
      <button
        type="submit"
        disabled={isDemoMode}
        title={isDemoMode ? 'Disponível depois de conectar o Supabase' : `Alternar ${label}`}
        className={`rounded-[4px] px-2 py-[3px] text-[10px] font-semibold uppercase tracking-[0.1em] transition-colors disabled:cursor-not-allowed ${
          value ? 'bg-forest text-cream' : 'bg-sage/70 text-forest/50 hover:bg-sage'
        }`}
      >
        {label}
      </button>
    </form>
  );
}

export default async function AdminProdutosPage({
  searchParams,
}: {
  searchParams: Promise<{ salvo?: string }>;
}) {
  const { salvo } = await searchParams;
  const products = await getAdminProducts();

  return (
    <>
      <AdminPageHeader
        title="Produtos"
        description={`${products.length} ${products.length === 1 ? 'produto cadastrado' : 'produtos cadastrados'}.`}
        action={{ href: '/admin/produtos/novo', label: 'Novo produto' }}
      />

      <SavedBanner show={salvo === '1'} />
      <AdminDemoBanner />

      {products.length === 0 ? (
        <div className="rounded-card border border-dashed border-forest/20 bg-white px-6 py-16 text-center">
          <p className="text-[15px] text-graphite/70">Nenhum produto cadastrado ainda.</p>
          <Link href="/admin/produtos/novo" className="btn-primary mt-5">
            <Plus className="h-4 w-4" aria-hidden />
            Cadastrar o primeiro produto
          </Link>
        </div>
      ) : (
        <div className="overflow-hidden rounded-card border border-forest/10 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-[13.5px]">
              <thead className="border-b border-forest/10 bg-cream/60">
                <tr className="text-[11px] uppercase tracking-[0.12em] text-forest/50">
                  <th className="px-4 py-3 font-semibold">Produto</th>
                  <th className="px-4 py-3 font-semibold">Categoria</th>
                  <th className="px-4 py-3 font-semibold">Preço</th>
                  <th className="px-4 py-3 font-semibold">Marcadores</th>
                  <th className="px-4 py-3 font-semibold">Ordem</th>
                  <th className="px-4 py-3 text-right font-semibold">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-forest/[0.07]">
                {products.map((product) => (
                  <tr key={product.id} className="align-middle transition-colors hover:bg-cream/40">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-[6px] bg-sage/50">
                          <ProductImage
                            src={product.image_url}
                            alt={product.name}
                            seed={product.slug}
                            sizes="44px"
                          />
                        </span>
                        <span className="min-w-0">
                          <Link
                            href={`/admin/produtos/${product.id}`}
                            className="block max-w-[320px] truncate font-medium text-graphite hover:text-forest"
                          >
                            {product.name}
                          </Link>
                          <span className="block max-w-[320px] truncate text-[12px] text-graphite/45">
                            /produto/{product.slug}
                          </span>
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-graphite/70">{product.category?.name ?? '—'}</td>
                    <td className="px-4 py-3 text-graphite/80">
                      {product.price ? formatPrice(product.price) : '—'}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1.5">
                        <FlagButton id={product.id} field="is_active" value={product.is_active} label="Ativo" />
                        <FlagButton id={product.id} field="is_featured" value={product.is_featured} label="Destaque" />
                        <FlagButton id={product.id} field="is_deal" value={product.is_deal} label="Oferta" />
                        <FlagButton id={product.id} field="is_find" value={product.is_find} label="Achadinho" />
                      </div>
                    </td>
                    <td className="px-4 py-3 text-graphite/60">{product.display_order}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1">
                        <Link
                          href={`/admin/produtos/${product.id}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] text-forest/60 transition-colors hover:bg-sage hover:text-forest"
                          aria-label={`Editar ${product.name}`}
                        >
                          <Pencil className="h-4 w-4" aria-hidden />
                        </Link>
                        <form action={deleteProduct} className="inline">
                          <input type="hidden" name="id" value={product.id} />
                          <button
                            type="submit"
                            disabled={isDemoMode}
                            aria-label={`Excluir ${product.name}`}
                            title={isDemoMode ? 'Disponível depois de conectar o Supabase' : 'Excluir'}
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
