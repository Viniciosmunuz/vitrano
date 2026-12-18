import { AdminDemoBanner, AdminPageHeader } from '@/components/admin/AdminUI';
import { ProductForm } from '@/components/admin/ProductForm';
import { getAdminCategories } from '@/lib/data/repository';
import { saveProduct } from '@/app/admin/actions';
import { isDemoMode } from '@/lib/env';

export const dynamic = 'force-dynamic';

export default async function NovoProdutoPage() {
  const categories = await getAdminCategories();
  const action = saveProduct.bind(null, null);

  return (
    <>
      <AdminPageHeader title="Novo produto" description="Cadastre um item na vitrine da Vitrano." />
      <AdminDemoBanner />
      <ProductForm action={action} categories={categories} readOnly={isDemoMode} />
    </>
  );
}
