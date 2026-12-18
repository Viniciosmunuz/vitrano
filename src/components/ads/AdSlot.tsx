'use client';

import { useEffect, useRef } from 'react';
import { adsenseClientId, adsenseEnabled } from '@/lib/env';
import { cn } from '@/lib/utils';

type AdFormat = 'auto' | 'horizontal' | 'rectangle' | 'vertical' | 'fluid';

type AdSlotProps = {
  /** data-ad-slot gerado no painel do Google AdSense. */
  slotId?: string;
  format?: AdFormat;
  layoutKey?: string;
  className?: string;
  /** Rotulo exibido acima do anuncio (exigido por boas praticas editoriais). */
  label?: string;
};

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/**
 * Espaco publicitario reutilizavel.
 *
 * - Enquanto NEXT_PUBLIC_ADSENSE_ENABLED nao for "true" (ou faltar o client id),
 *   nada e carregado: em producao o espaco simplesmente nao aparece e em
 *   desenvolvimento mostramos um marcador discreto, nunca um anuncio falso.
 */
export function AdSlot({ slotId, format = 'auto', layoutKey, className, label = 'Publicidade' }: AdSlotProps) {
  const ref = useRef<HTMLModElement>(null);
  const pushed = useRef(false);

  useEffect(() => {
    if (!adsenseEnabled || !slotId || pushed.current) return;
    try {
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.push({});
      pushed.current = true;
    } catch (error) {
      console.error('[vitrano] AdSense:', error);
    }
  }, [slotId]);

  if (!adsenseEnabled || !slotId) {
    if (process.env.NODE_ENV !== 'development') return null;
    return (
      <div
        className={cn(
          'flex min-h-[90px] items-center justify-center rounded-[8px] border border-dashed border-forest/15 bg-sage/30 px-4 text-center',
          className,
        )}
      >
        <span className="text-[11px] uppercase tracking-[0.16em] text-forest/40">
          Espaço reservado para anúncio{slotId ? ` · ${slotId}` : ''}
        </span>
      </div>
    );
  }

  return (
    <div className={cn('w-full', className)}>
      <p className="mb-1 text-center text-[10px] uppercase tracking-[0.16em] text-forest/35">{label}</p>
      <ins
        ref={ref}
        className="adsbygoogle block"
        style={{ display: 'block' }}
        data-ad-client={adsenseClientId}
        data-ad-slot={slotId}
        data-ad-format={format}
        data-ad-layout-key={layoutKey}
        data-full-width-responsive="true"
      />
    </div>
  );
}
