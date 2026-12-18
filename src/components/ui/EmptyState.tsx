import Link from 'next/link';
import { PackageSearch } from 'lucide-react';

export function EmptyState({
  title,
  description,
  actionLabel,
  actionHref,
}: {
  title: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
}) {
  return (
    <div className="surface flex flex-col items-center px-6 py-16 text-center">
      <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-sage">
        <PackageSearch className="h-5 w-5 text-forest" aria-hidden />
      </span>
      <h3 className="font-display text-xl font-semibold text-forest">{title}</h3>
      {description ? <p className="mt-2 max-w-md text-sm text-graphite/70">{description}</p> : null}
      {actionHref && actionLabel ? (
        <Link href={actionHref} className="btn-outline mt-6">
          {actionLabel}
        </Link>
      ) : null}
    </div>
  );
}
