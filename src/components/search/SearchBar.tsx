'use client';

import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { Search } from 'lucide-react';
import { cn } from '@/lib/utils';

export function SearchBar({
  defaultValue = '',
  placeholder = 'Buscar produtos',
  className,
  autoFocus = false,
  tone = 'light',
  onSubmitted,
}: {
  defaultValue?: string;
  placeholder?: string;
  className?: string;
  autoFocus?: boolean;
  tone?: 'light' | 'dark';
  onSubmitted?: () => void;
}) {
  const router = useRouter();
  const [term, setTerm] = useState(defaultValue);
  const dark = tone === 'dark';

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = term.trim();
    router.push(value ? `/buscar?q=${encodeURIComponent(value)}` : '/buscar');
    onSubmitted?.();
  }

  return (
    <form role="search" onSubmit={handleSubmit} className={cn('relative w-full', className)}>
      <label htmlFor="busca-vitrano" className="sr-only">
        Buscar produtos na Vitrano
      </label>
      <Search
        className={cn(
          'pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2',
          dark ? 'text-cream/45' : 'text-forest/40',
        )}
        aria-hidden
      />
      <input
        id="busca-vitrano"
        type="search"
        value={term}
        autoFocus={autoFocus}
        onChange={(event) => setTerm(event.target.value)}
        placeholder={placeholder}
        className={cn(
          'input pl-10 pr-20',
          dark &&
            'border-white/15 bg-white/[0.07] text-cream placeholder:text-cream/45 focus:border-white/30 focus:ring-white/15',
        )}
      />
      <button
        type="submit"
        className={cn(
          'absolute right-1.5 top-1/2 -translate-y-1/2 rounded-[6px] px-3 py-1.5 text-xs font-semibold transition-colors',
          dark ? 'bg-amber text-ink hover:bg-amber-deep hover:text-white' : 'bg-forest text-cream hover:bg-forest-600',
        )}
      >
        Buscar
      </button>
    </form>
  );
}
