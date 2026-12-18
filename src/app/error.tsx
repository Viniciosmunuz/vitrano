'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { AlertTriangle } from 'lucide-react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('[vitrano]', error);
  }, [error]);

  return (
    <div className="container-vitrano flex min-h-[60vh] items-center justify-center py-20">
      <div className="max-w-md text-center">
        <span className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-amber-soft">
          <AlertTriangle className="h-6 w-6 text-amber-deep" strokeWidth={1.6} aria-hidden />
        </span>
        <h1 className="font-display text-[28px] font-semibold leading-tight text-forest sm:text-[34px]">
          Algo deu errado ao carregar esta página
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-graphite/70">
          O erro foi registrado. Você pode tentar de novo ou voltar para a vitrine.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={reset} className="btn-primary">
            Tentar de novo
          </button>
          <Link href="/" className="btn-outline">
            Voltar ao início
          </Link>
        </div>
      </div>
    </div>
  );
}
