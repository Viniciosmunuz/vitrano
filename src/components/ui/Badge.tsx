import { cn } from '@/lib/utils';

type Variant = 'amber' | 'forest' | 'sage' | 'outline';

const variants: Record<Variant, string> = {
  amber: 'bg-amber text-forest-900',
  forest: 'bg-forest text-cream',
  sage: 'bg-sage text-forest-700',
  outline: 'border border-forest/20 text-forest/70',
};

export function Badge({
  children,
  variant = 'sage',
  className,
}: {
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-[4px] px-2 py-[3px] text-[10px] font-semibold uppercase tracking-[0.12em]',
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
