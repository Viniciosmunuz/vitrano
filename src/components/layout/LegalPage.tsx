import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { formatDate } from '@/lib/utils';
import { legalUpdatedAt } from '@/lib/site';

export function LegalPage({
  title,
  intro,
  children,
  showUpdatedAt = true,
}: {
  title: string;
  intro?: string;
  children: React.ReactNode;
  showUpdatedAt?: boolean;
}) {
  return (
    <div className="container-vitrano py-10">
      <Breadcrumbs items={[{ label: title }]} />
      <div className="mx-auto max-w-[720px]">
        <header className="mb-8">
          <h1 className="font-display text-[32px] font-semibold leading-tight text-forest sm:text-[40px]">
            {title}
          </h1>
          {intro ? <p className="mt-4 text-[17px] leading-relaxed text-graphite/70">{intro}</p> : null}
          {showUpdatedAt ? (
            <p className="mt-4 text-[12.5px] uppercase tracking-[0.12em] text-forest/40">
              Atualizado em {formatDate(legalUpdatedAt)}
            </p>
          ) : null}
        </header>
        <div className="prose-vitrano">{children}</div>
      </div>
    </div>
  );
}
