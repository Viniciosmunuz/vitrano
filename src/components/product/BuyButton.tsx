import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * Botao de compra.
 * Aponta para /ir/[slug], que resolve o link cadastrado do produto e
 * redireciona o visitante para a loja parceira (funciona em desktop e celular).
 */
export function BuyButton({
  slug,
  available,
  size = 'md',
  className,
}: {
  slug: string;
  available: boolean;
  size?: 'md' | 'lg';
  className?: string;
}) {
  const base = cn(
    'btn-amber w-full',
    size === 'lg' ? 'py-4 text-[15px] tracking-[0.08em]' : 'py-3 text-sm tracking-[0.06em]',
    className,
  );

  if (!available) {
    return (
      <span
        aria-disabled="true"
        className={cn(base, 'pointer-events-none select-none bg-sage text-forest/50')}
        title="Produto de demonstração: nenhum link de compra cadastrado."
      >
        COMPRAR
      </span>
    );
  }

  return (
    <a
      href={`/ir/${slug}`}
      target="_blank"
      rel="nofollow sponsored noopener noreferrer"
      className={base}
    >
      COMPRAR
      <ArrowUpRight className={size === 'lg' ? 'h-[18px] w-[18px]' : 'h-4 w-4'} aria-hidden />
    </a>
  );
}
