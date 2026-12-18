import { cn } from '@/lib/utils';

/** Aviso curto de transparencia, usado nas paginas de produto e listagens. */
export function AffiliateDisclosure({ className }: { className?: string }) {
  return (
    <p className={cn('text-[12.5px] leading-relaxed text-graphite/55', className)}>
      Alguns links desta página são links de afiliados e podem gerar comissão para a Vitrano, sem custo
      adicional para você. A compra é concluída na loja parceira, responsável por preço, estoque e
      entrega.{' '}
      <a
        href="/aviso-de-afiliados"
        className="underline underline-offset-2 transition-colors hover:text-forest"
      >
        Saiba mais
      </a>
      .
    </p>
  );
}
