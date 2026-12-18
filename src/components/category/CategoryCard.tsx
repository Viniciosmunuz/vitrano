import Link from 'next/link';
import * as Icons from 'lucide-react';
import type { Category } from '@/lib/types';

function CategoryIcon({ name }: { name: string | null }) {
  const Fallback = Icons.Sparkle;
  const Icon = (name && (Icons as unknown as Record<string, Icons.LucideIcon>)[name]) || Fallback;
  return <Icon className="h-5 w-5 text-forest" strokeWidth={1.6} aria-hidden />;
}

export function CategoryCard({ category }: { category: Category }) {
  return (
    <Link
      href={`/categorias/${category.slug}`}
      className="group flex items-center gap-3 rounded-card border border-forest/10 bg-white px-4 py-3.5 shadow-card transition-all duration-300 ease-soft hover:border-forest/20 hover:shadow-lift"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-sage transition-colors duration-300 group-hover:bg-amber-soft">
        <CategoryIcon name={category.icon} />
      </span>
      <span className="min-w-0">
        <span className="block truncate text-[14px] font-medium text-graphite">{category.name}</span>
        {category.description ? (
          <span className="mt-0.5 block truncate text-[12px] text-graphite/55">{category.description}</span>
        ) : null}
      </span>
    </Link>
  );
}
