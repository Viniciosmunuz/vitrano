import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Você está em" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1 text-[13px] text-forest/60">
        <li>
          <Link href="/" className="link-quiet">
            Início
          </Link>
        </li>
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`} className="flex items-center gap-1">
            <ChevronRight className="h-3.5 w-3.5 text-forest/30" aria-hidden />
            {item.href ? (
              <Link href={item.href} className="link-quiet">
                {item.label}
              </Link>
            ) : (
              <span className="text-forest/80">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
