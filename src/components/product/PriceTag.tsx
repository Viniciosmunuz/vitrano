import { discountPercent, formatPrice } from '@/lib/utils';
import { cn } from '@/lib/utils';

export function PriceTag({
  price,
  previousPrice,
  size = 'md',
}: {
  price: number | null;
  previousPrice: number | null;
  size?: 'md' | 'lg';
}) {
  const discount = discountPercent(price, previousPrice);

  if (price === null) {
    return <p className="text-sm text-graphite/60">Preço na loja parceira</p>;
  }

  return (
    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
      {previousPrice && discount ? (
        <span className="text-[13px] text-graphite/45 line-through">{formatPrice(previousPrice)}</span>
      ) : null}
      <span
        className={cn(
          'font-semibold tracking-tight text-forest',
          size === 'lg' ? 'text-[30px]' : 'text-[19px]',
        )}
      >
        {formatPrice(price)}
      </span>
      {discount ? (
        <span className="rounded-[4px] bg-amber-soft px-1.5 py-[2px] text-[11px] font-bold text-amber-deep">
          -{discount}%
        </span>
      ) : null}
    </div>
  );
}
