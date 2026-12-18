import Link from 'next/link';
import type { Category } from '@/lib/types';
import { LogoMark } from '@/components/brand/Logo';

const institucional = [
  { label: 'Sobre a Vitrano', href: '/sobre' },
  { label: 'Contato', href: '/contato' },
  { label: 'Conteúdos', href: '/conteudos' },
];

const legal = [
  { label: 'Política de Privacidade', href: '/politica-de-privacidade' },
  { label: 'Política de Cookies', href: '/politica-de-cookies' },
  { label: 'Termos de Uso', href: '/termos-de-uso' },
  { label: 'Aviso de Afiliados', href: '/aviso-de-afiliados' },
];

export function Footer({ categories }: { categories: Category[] }) {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20 bg-ink text-cream/80">
      <div className="container-vitrano py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <LogoMark className="h-14 w-auto" />
            <p className="mt-3 max-w-xs text-[14px] leading-relaxed text-cream/65">
              Descobertas que valem a pena. Uma vitrine independente de produtos selecionados à mão.
            </p>
          </div>

          <nav aria-label="Categorias" className="md:col-span-3">
            <h2 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-cream/50">
              Categorias
            </h2>
            <ul className="space-y-2 text-[14px]">
              {categories.slice(0, 6).map((category) => (
                <li key={category.id}>
                  <Link
                    href={`/categorias/${category.slug}`}
                    className="text-cream/70 transition-colors hover:text-cream"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Institucional" className="md:col-span-2">
            <h2 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-cream/50">
              Vitrano
            </h2>
            <ul className="space-y-2 text-[14px]">
              {institucional.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-cream/70 transition-colors hover:text-cream">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Legal" className="md:col-span-3">
            <h2 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-cream/50">
              Transparência
            </h2>
            <ul className="space-y-2 text-[14px]">
              {legal.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-cream/70 transition-colors hover:text-cream">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 space-y-4 border-t border-cream/15 pt-7 text-[13px] leading-relaxed text-cream/55">
          <p>
            A Vitrano é uma plataforma independente de descoberta e recomendação de produtos. Alguns
            links desta página são links de afiliados: se você concluir uma compra na loja parceira, a
            Vitrano pode receber uma comissão, <strong className="font-medium text-cream/75">sem custo
            adicional para você</strong>. A Vitrano não vende, não mantém estoque, não processa
            pagamentos e não realiza entregas — a compra é feita diretamente na plataforma de destino,
            que também responde por preço, disponibilidade, prazo, troca e garantia.
          </p>
          <p>
            A Vitrano não pertence ao Mercado Livre nem é operada por ele. Marcas citadas pertencem aos
            seus respectivos titulares.
          </p>
          <p className="pt-2 text-cream/45">© {year} Vitrano. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
