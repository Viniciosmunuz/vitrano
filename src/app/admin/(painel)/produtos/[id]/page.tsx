import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ExternalLink } from 'lucide-react';
import { AdminDemoBanner, AdminPageHeader } from '@/components/admin/AdminUI';
import { ProductForm } from '@/components/admin/ProductForm';
import { getAdminCategories, getAdminProductById } from '@/lib/data/repository';
import { saveProduct } from '@/app/admin/actions';
import { isDemoMode } from '@/lib/env';

export const dynamic = 'force-dynamic';

export default async function EditarProdutoPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [product, categories] = await Promise.all([getAdminProductById(id), getAdminCategories()]);
  if (!product) notFound();

  const action = saveProduct.bind(null, product.id);

  return (
    <>
      <AdminPageHeader title="Editar produto" description={product.name} />
      <p className="-mt-3 mb-6">
        <Link
          href={`/produto/${product.slug}`}
          target="_blank"
          className="inline-flex items-center gap-1.5 text-[13px] text-forest/60 transition-colors hover:text-forest"
        >
          Ver na vitrine
          <ExternalLink className="h-3.5 w-3.5" aria-hidden />
        </Link>
      </p>
      <AdminDemoBanner />
      <ProductForm action={action} categories={categories} product={product} readOnly={isDemoMode} />
    </>
  );
}
