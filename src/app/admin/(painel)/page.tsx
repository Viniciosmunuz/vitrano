import Link from 'next/link';
import { ArrowRight, ExternalLink, FileText, Package, Tags } from 'lucide-react';
import { AdminDemoBanner, AdminPageHeader, StatCard } from '@/components/admin/AdminUI';
import { getAdminStats } from '@/lib/data/repository';

export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
  const stats = await getAdminStats();

  return (
    <>
      <AdminPageHeader
        title="Dashboard"
        description="Visão geral do catálogo da Vitrano."
      />

      <AdminDemoBanner />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Produtos cadastrados" value={stats.totalProducts} href="/admin/produtos" />
        <StatCard label="Produtos ativos" value={stats.activeProducts} hint="Visíveis na vitrine" />
        <StatCard label="Produtos inativos" value={stats.inactiveProducts} hint="Ocultos do site" />
        <StatCard label="Em destaque" value={stats.featuredProducts} hint="Aparecem na página inicial" />
        <StatCard label="Categorias" value={stats.totalCategories} href="/admin/categorias" />
        <StatCard label="Categorias ativas" value={stats.activeCategories} />
        <StatCard label="Conteúdos" value={stats.totalArticles} hint="Guias e recomendações" href="/admin/conteudos" />
      </div>

      <section className="mt-8 grid gap-4 lg:grid-cols-2">
        <div className="rounded-card border border-forest/10 bg-white p-6">
          <h2 className="font-display text-[19px] font-semibold text-forest">Atalhos</h2>
          <div className="mt-4 space-y-2">
            <Link
              href="/admin/produtos/novo"
              className="flex items-center justify-between rounded-[8px] border border-forest/10 px-4 py-3 text-[14px] text-graphite transition-colors hover:border-forest/25 hover:bg-cream/60"
            >
              <span className="flex items-center gap-2.5">
                <Package className="h-[17px] w-[17px] text-forest/60" strokeWidth={1.7} aria-hidden />
                Cadastrar produto
              </span>
              <ArrowRight className="h-4 w-4 text-forest/40" aria-hidden />
            </Link>
            <Link
              href="/admin/categorias/nova"
              className="flex items-center justify-between rounded-[8px] border border-forest/10 px-4 py-3 text-[14px] text-graphite transition-colors hover:border-forest/25 hover:bg-cream/60"
            >
              <span className="flex items-center gap-2.5">
                <Tags className="h-[17px] w-[17px] text-forest/60" strokeWidth={1.7} aria-hidden />
                Cadastrar categoria
              </span>
              <ArrowRight className="h-4 w-4 text-forest/40" aria-hidden />
            </Link>
            <Link
              href="/admin/conteudos/novo"
              className="flex items-center justify-between rounded-[8px] border border-forest/10 px-4 py-3 text-[14px] text-graphite transition-colors hover:border-forest/25 hover:bg-cream/60"
            >
              <span className="flex items-center gap-2.5">
                <FileText className="h-[17px] w-[17px] text-forest/60" strokeWidth={1.7} aria-hidden />
                Escrever conteúdo
              </span>
              <ArrowRight className="h-4 w-4 text-forest/40" aria-hidden />
            </Link>
          </div>
        </div>

        <div className="rounded-card border border-forest/10 bg-white p-6">
          <h2 className="font-display text-[19px] font-semibold text-forest">Vendas e comissões</h2>
          <p className="mt-3 text-[14px] leading-relaxed text-graphite/70">
            A Vitrano não processa pagamentos e não tem acesso aos pedidos: cliques que viram venda,
            status da comissão e pagamentos ficam registrados no painel do programa de afiliados do
            Mercado Livre. Não exibimos esses números aqui para não mostrar dado estimado como se fosse
            real.
          </p>
          <a
            href="https://www.mercadolivre.com.br/afiliados/panel"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-[13.5px] font-semibold text-forest transition-colors hover:text-amber-deep"
          >
            Abrir o painel de afiliados
            <ExternalLink className="h-3.5 w-3.5" aria-hidden />
          </a>
        </div>
      </section>
    </>
  );
}
