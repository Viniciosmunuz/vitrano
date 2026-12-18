import Link from 'next/link';
import { Info } from 'lucide-react';
import { isDemoMode } from '@/lib/env';
import { cn } from '@/lib/utils';

export function AdminPageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: { href: string; label: string };
}) {
  return (
    <header className="mb-7 flex flex-wrap items-start justify-between gap-4">
      <div>
        <h1 className="font-display text-[26px] font-semibold text-forest">{title}</h1>
        {description ? <p className="mt-1.5 text-[14px] text-graphite/65">{description}</p> : null}
      </div>
      {action ? (
        <Link href={action.href} className="btn-primary py-2.5 text-[13.5px]">
          {action.label}
        </Link>
      ) : null}
    </header>
  );
}

export function StatCard({
  label,
  value,
  hint,
  href,
}: {
  label: string;
  value: number | string;
  hint?: string;
  href?: string;
}) {
  const content = (
    <div className="h-full rounded-card border border-forest/10 bg-white p-5 transition-shadow duration-300 hover:shadow-card">
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-forest/45">{label}</p>
      <p className="mt-2 font-display text-[30px] font-semibold leading-none text-forest">{value}</p>
      {hint ? <p className="mt-2 text-[12.5px] text-graphite/55">{hint}</p> : null}
    </div>
  );
  return href ? <Link href={href}>{content}</Link> : content;
}

export function AdminDemoBanner({ className }: { className?: string }) {
  if (!isDemoMode) return null;
  return (
    <div
      className={cn(
        'mb-6 flex items-start gap-2.5 rounded-[8px] border border-amber/40 bg-amber-soft/40 px-4 py-3 text-[13px] leading-relaxed text-forest-800',
        className,
      )}
    >
      <Info className="mt-[2px] h-4 w-4 shrink-0 text-amber-deep" aria-hidden />
      <p>
        <strong className="font-semibold">Modo demonstração (somente leitura).</strong> O Supabase ainda
        não está conectado: os dados abaixo vêm do catálogo de exemplo e nenhuma alteração é gravada.
        Preencha <code className="rounded bg-white/70 px-1">NEXT_PUBLIC_SUPABASE_URL</code> e{' '}
        <code className="rounded bg-white/70 px-1">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> para ativar o
        cadastro.
      </p>
    </div>
  );
}

export function SavedBanner({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <p className="mb-6 rounded-[8px] border border-forest/15 bg-sage/60 px-4 py-3 text-[13.5px] text-forest-800">
      Alterações salvas.
    </p>
  );
}

export function AdminCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('rounded-card border border-forest/10 bg-white', className)}>{children}</div>
  );
}
