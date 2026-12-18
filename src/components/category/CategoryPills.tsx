import Link from 'next/link';
import type { Category } from '@/lib/types';
import { cn } from '@/lib/utils';

export function CategoryPills({
  categories,
  activeSlug,
}: {
  categories: Category[];
  activeSlug?: string;
}) {
  return (
    <nav aria-label="Categorias" className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
      <ul className="flex w-max gap-2 pb-1 sm:w-auto sm:flex-wrap">
        <li>
          <Link
            href="/produtos"
            className={cn(
              'inline-flex rounded-full border px-3.5 py-1.5 text-[13px] transition-colors',
              !activeSlug
                ? 'border-forest bg-forest text-cream'
                : 'border-forest/15 bg-white text-forest/70 hover:border-forest/35 hover:text-forest',
            )}
          >
            Todos
          </Link>
        </li>
        {categories.map((category) => (
          <li key={category.id}>
            <Link
              href={`/categorias/${category.slug}`}
              className={cn(
                'inline-flex rounded-full border px-3.5 py-1.5 text-[13px] transition-colors',
                activeSlug === category.slug
                  ? 'border-forest bg-forest text-cream'
                  : 'border-forest/15 bg-white text-forest/70 hover:border-forest/35 hover:text-forest',
              )}
            >
              {category.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
