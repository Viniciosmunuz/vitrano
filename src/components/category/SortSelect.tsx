'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { ArrowUpDown } from 'lucide-react';
import type { ProductSort } from '@/lib/types';

const options: Array<{ value: ProductSort; label: string }> = [
  { value: 'relevance', label: 'Ordem da vitrine' },
  { value: 'price-asc', label: 'Menor preço' },
  { value: 'price-desc', label: 'Maior preço' },
  { value: 'discount', label: 'Maior desconto' },
  { value: 'newest', label: 'Mais recentes' },
];

export function SortSelect({ value }: { value: ProductSort }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function handleChange(next: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (next === 'relevance') params.delete('ordenar');
    else params.set('ordenar', next);
    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  return (
    <div className="flex items-center gap-2">
      <ArrowUpDown className="h-4 w-4 text-forest/40" aria-hidden />
      <label htmlFor="ordenar" className="sr-only">
        Ordenar produtos
      </label>
      <select
        id="ordenar"
        value={value}
        onChange={(event) => handleChange(event.target.value)}
        className="rounded-[8px] border border-forest/15 bg-white py-2 pl-3 pr-8 text-[13px] text-graphite focus:border-forest/40 focus:outline-none focus:ring-2 focus:ring-forest/15"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
