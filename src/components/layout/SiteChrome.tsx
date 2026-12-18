'use client';

import { usePathname } from 'next/navigation';
import type { Category } from '@/lib/types';
import { Header } from './Header';
import { Footer } from './Footer';

/**
 * O painel administrativo tem o proprio layout: cabecalho e rodape
 * publicos nao aparecem em /admin.
 */
export function SiteChrome({
  categories,
  children,
}: {
  categories: Category[];
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isAdmin = pathname === '/admin' || pathname.startsWith('/admin/');

  if (isAdmin) return <>{children}</>;

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-[8px] focus:bg-forest focus:px-4 focus:py-2 focus:text-cream"
      >
        Ir para o conteúdo
      </a>
      <Header categories={categories} />
      <main id="conteudo" className="flex-1">
        {children}
      </main>
      <Footer categories={categories} />
    </>
  );
}
