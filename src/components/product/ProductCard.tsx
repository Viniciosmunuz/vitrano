import Link from 'next/link';
import type { Product } from '@/lib/types';
import { Badge } from '@/components/ui/Badge';
import { BuyButton } from './BuyButton';
import { PriceTag } from './PriceTag';
import { ProductImage } from './ProductImage';
import { discountPercent } from '@/lib/utils';

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const discount = discountPercent(product.price, product.previous_price);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-card border border-forest/10 bg-white shadow-card transition-shadow duration-300 ease-soft hover:shadow-lift">
      <Link
        href={`/produto/${product.slug}`}
        className="relative block aspect-[4/5] overflow-hidden bg-sage/40"
        tabIndex={-1}
        aria-hidden="true"
      >
        <ProductImage
          src={product.image_url}
          alt={product.name}
          seed={product.slug}
          priority={priority}
          className="group-hover:scale-[1.03]"
        />
        {discount ? (
          <span className="absolute left-3 top-3">
            <Badge variant="amber">-{discount}%</Badge>
          </span>
        ) : null}
      </Link>

      <div className="flex flex-1 flex-col px-4 pb-4 pt-3.5">
        {product.category ? (
          <Link
            href={`/categorias/${product.category.slug}`}
            className="mb-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-forest/45 transition-colors hover:text-forest"
          >
            {product.category.name}
          </Link>
        ) : null}

        <h3 className="mb-2.5 text-[15px] font-medium leading-snug text-graphite">
          <Link
            href={`/produto/${product.slug}`}
            className="transition-colors duration-200 hover:text-forest"
          >
            <span className="line-clamp-2">{product.name}</span>
          </Link>
        </h3>

        <div className="mt-auto space-y-3.5">
          <PriceTag price={product.price} previousPrice={product.previous_price} />
          <BuyButton slug={product.slug} available={Boolean(product.affiliate_url)} />
        </div>
      </div>
    </article>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-card border border-forest/10 bg-white">
      <div className="skeleton aspect-[4/5]" />
      <div className="space-y-3 p-4">
        <div className="skeleton h-3 w-1/3 rounded" />
        <div className="skeleton h-4 w-full rounded" />
        <div className="skeleton h-4 w-2/3 rounded" />
        <div className="skeleton h-10 w-full rounded-[8px]" />
      </div>
    </div>
  );
}
