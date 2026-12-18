import { ProductGridSkeleton } from '@/components/product/ProductGrid';

export default function Loading() {
  return (
    <div className="container-vitrano py-12">
      <div className="skeleton mb-4 h-4 w-32 rounded" />
      <div className="skeleton mb-10 h-10 w-2/3 max-w-md rounded" />
      <ProductGridSkeleton />
    </div>
  );
}
