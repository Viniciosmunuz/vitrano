'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { ExternalLink, FileText, Image as ImageIcon, LayoutDashboard, LogOut, Menu, Package, Tags, X } from 'lucide-react';
import { Wordmark } from '@/components/brand/Logo';
import { signOutAction } from '@/app/admin/actions';
import { cn } from '@/lib/utils';

const links = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { href: '/admin/produtos', label: 'Produtos', icon: Package },
  { href: '/admin/categorias', label: 'Categorias', icon: Tags },
  { href: '/admin/conteudos', label: 'Conteúdos', icon: FileText },
  { href: '/admin/banners', label: 'Banners', icon: ImageIcon },
];

export function AdminShell({
  children,
  userEmail,
}: {
  children: React.ReactNode;
  userEmail: string | null;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const nav = (
    <nav className="space-y-1">
      {links.map((link) => {
        const active = link.exact ? pathname === link.href : pathname.startsWith(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
            className={cn(
              'flex items-center gap-3 rounded-[8px] px-3 py-2.5 text-[14px] transition-colors',
              active ? 'bg-cream/15 font-medium text-cream' : 'text-cream/65 hover:bg-cream/10 hover:text-cream',
            )}
          >
            <link.icon className="h-[17px] w-[17px]" strokeWidth={1.7} aria-hidden />
            {link.label}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="flex min-h-screen bg-cream">
      {/* Sidebar desktop */}
      <aside className="hidden w-[248px] shrink-0 flex-col justify-between bg-ink px-5 py-6 lg:flex">
        <div>
          <Link href="/admin" className="mb-9 block">
            <Wordmark className="text-cream" />
            <span className="mt-1 block text-[11px] uppercase tracking-[0.16em] text-cream/45">
              Painel administrativo
            </span>
          </Link>
          {nav}
        </div>
        <div className="space-y-3 border-t border-cream/15 pt-5">
          {userEmail ? <p className="truncate text-[12px] text-cream/50">{userEmail}</p> : null}
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-2 text-[13px] text-cream/65 transition-colors hover:text-cream"
          >
            <ExternalLink className="h-4 w-4" aria-hidden />
            Ver o site
          </Link>
          <form action={signOutAction}>
            <button
              type="submit"
              className="flex items-center gap-2 text-[13px] text-cream/65 transition-colors hover:text-cream"
            >
              <LogOut className="h-4 w-4" aria-hidden />
              Sair
            </button>
          </form>
        </div>
      </aside>

      {/* Sidebar mobile */}
      {open ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Fechar menu"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-ink/60"
          />
          <aside className="absolute inset-y-0 left-0 flex w-[260px] flex-col justify-between bg-ink px-5 py-6">
            <div>
              <div className="mb-8 flex items-center justify-between">
                <Wordmark className="text-cream" />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="text-cream/70"
                  aria-label="Fechar menu"
                >
                  <X className="h-5 w-5" aria-hidden />
                </button>
              </div>
              {nav}
            </div>
            <form action={signOutAction}>
              <button type="submit" className="flex items-center gap-2 text-[13px] text-cream/65">
                <LogOut className="h-4 w-4" aria-hidden />
                Sair
              </button>
            </form>
          </aside>
        </div>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-forest/10 bg-white px-5 py-3 lg:hidden">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] text-forest"
            aria-label="Abrir menu"
          >
            <Menu className="h-5 w-5" aria-hidden />
          </button>
          <Wordmark className="text-forest text-xl" />
          <Link href="/" target="_blank" className="text-forest/60" aria-label="Ver o site">
            <ExternalLink className="h-[18px] w-[18px]" aria-hidden />
          </Link>
        </header>

        <div className="min-w-0 flex-1 px-5 py-7 sm:px-8 sm:py-9">{children}</div>
      </div>
    </div>
  );
}
