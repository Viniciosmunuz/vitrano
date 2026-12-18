import { notFound } from 'next/navigation';
import { AdminDemoBanner, AdminPageHeader } from '@/components/admin/AdminUI';
import { CategoryForm } from '@/components/admin/CategoryForm';
import { getAdminCategoryById } from '@/lib/data/repository';
import { saveCategory } from '@/app/admin/actions';
import { isDemoMode } from '@/lib/env';

export const dynamic = 'force-dynamic';

export default async function EditarCategoriaPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const category = await getAdminCategoryById(id);
  if (!category) notFound();

  const action = saveCategory.bind(null, category.id);

  return (
    <>
      <AdminPageHeader title="Editar categoria" description={category.name} />
      <AdminDemoBanner />
      <CategoryForm action={action} category={category} readOnly={isDemoMode} />
    </>
  );
}
