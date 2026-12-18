import type { Product } from '@/lib/types';
import { ProductCard, ProductCardSkeleton } from './ProductCard';

export function ProductGrid({
  products,
  priorityCount = 0,
  columns = 4,
}: {
  products: Product[];
  priorityCount?: number;
  columns?: 3 | 4;
}) {
  const grid =
    columns === 3
      ? 'grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3'
      : 'grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4';

  return (
    <div className={grid}>
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} priority={index < priorityCount} />
      ))}
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
      {Array.from({ length: count }).map((_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  );
}
