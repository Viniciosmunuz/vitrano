'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import type { Category } from '@/lib/types';
import { Logo } from '@/components/brand/Logo';
import { SearchBar } from '@/components/search/SearchBar';
import { cn } from '@/lib/utils';

const navigation = [
  { label: 'Vitrine', href: '/produtos' },
  { label: 'Ofertas', href: '/categorias/ofertas' },
  { label: 'Achadinhos', href: '/achadinhos' },
  { label: 'Conteúdos', href: '/conteudos' },
  { label: 'Sobre', href: '/sobre' },
];

export function Header({ categories }: { categories: Category[] }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-50">
        {/* Barra principal — fundo da marca */}
        <div className="bg-ink">
          <div className="container-vitrano">
            <div className="flex h-[72px] items-center justify-between gap-6 sm:h-[84px]">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setMenuOpen(true)}
                  className="-ml-2 inline-flex h-10 w-10 items-center justify-center rounded-[8px] text-cream/80 transition-colors hover:bg-white/10 hover:text-cream lg:hidden"
                  aria-label="Abrir menu"
                  aria-expanded={menuOpen}
                >
                  <Menu className="h-5 w-5" aria-hidden />
                </button>
                <Logo priority />
              </div>

              <nav aria-label="Principal" className="hidden lg:block">
                <ul className="flex items-center gap-7">
                  {navigation.map((item) => {
                    const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className={cn(
                            'relative py-2 text-[14px] transition-colors duration-200',
                            active ? 'font-medium text-cream' : 'text-cream/65 hover:text-cream',
                          )}
                        >
                          {item.label}
                          {active ? (
                            <span className="absolute -bottom-[2px] left-0 h-[2px] w-full rounded-full bg-amber" />
                          ) : null}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="flex items-center gap-2">
                <div className="hidden w-[280px] xl:block">
                  <SearchBar tone="dark" />
                </div>
                <button
                  type="button"
                  onClick={() => setSearchOpen((open) => !open)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] text-cream/80 transition-colors hover:bg-white/10 hover:text-cream xl:hidden"
                  aria-label="Buscar produtos"
                  aria-expanded={searchOpen}
                >
                  <Search className="h-[18px] w-[18px]" aria-hidden />
                </button>
              </div>
            </div>

            {searchOpen ? (
              <div className="pb-4 xl:hidden">
                <SearchBar tone="dark" autoFocus onSubmitted={() => setSearchOpen(false)} />
              </div>
            ) : null}
          </div>
        </div>

        {/* Faixa de categorias (desktop) */}
        {categories.length ? (
          <div className="hidden border-b border-forest/10 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85 lg:block">
            <div className="container-vitrano">
              <ul className="flex items-center gap-6 overflow-x-auto py-2.5">
                {categories.map((category) => (
                  <li key={category.id}>
                    <Link
                      href={`/categorias/${category.slug}`}
                      className={cn(
                        'whitespace-nowrap text-[13px] transition-colors duration-200',
                        pathname === `/categorias/${category.slug}`
                          ? 'font-medium text-forest'
                          : 'text-graphite/60 hover:text-forest',
                      )}
                    >
                      {category.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : null}
      </header>

      {/* Menu mobile */}
      <div
        className={cn('fixed inset-0 z-[60] lg:hidden', menuOpen ? 'pointer-events-auto' : 'pointer-events-none')}
        aria-hidden={!menuOpen}
      >
        <button
          type="button"
          tabIndex={menuOpen ? 0 : -1}
          aria-label="Fechar menu"
          onClick={() => setMenuOpen(false)}
          className={cn(
            'absolute inset-0 bg-ink/50 transition-opacity duration-300',
            menuOpen ? 'opacity-100' : 'opacity-0',
          )}
        />
        <div
          className={cn(
            'absolute inset-y-0 left-0 flex w-[85%] max-w-[340px] flex-col bg-cream shadow-2xl transition-transform duration-300 ease-soft',
            menuOpen ? 'translate-x-0' : '-translate-x-full',
          )}
        >
          <div className="flex items-center justify-between bg-ink px-5 py-3.5">
            <Logo imageClassName="h-9 w-auto" />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] text-cream/80 transition-colors hover:bg-white/10"
              aria-label="Fechar menu"
              tabIndex={menuOpen ? 0 : -1}
            >
              <X className="h-5 w-5" aria-hidden />
            </button>
          </div>

          <div className="overflow-y-auto px-5 py-5">
            <SearchBar onSubmitted={() => setMenuOpen(false)} />

            <ul className="mt-6 space-y-1">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    tabIndex={menuOpen ? 0 : -1}
                    className="block rounded-[8px] px-3 py-2.5 text-[15px] text-graphite transition-colors hover:bg-white hover:text-forest"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            {categories.length ? (
              <>
                <p className="eyebrow mt-7 px-3">Categorias</p>
                <ul className="mt-2 space-y-1 pb-6">
                  {categories.map((category) => (
                    <li key={category.id}>
                      <Link
                        href={`/categorias/${category.slug}`}
                        tabIndex={menuOpen ? 0 : -1}
                        className="block rounded-[8px] px-3 py-2 text-[14px] text-graphite/75 transition-colors hover:bg-white hover:text-forest"
                      >
                        {category.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
          </div>
        </div>
      </div>
    </>
  );
}
