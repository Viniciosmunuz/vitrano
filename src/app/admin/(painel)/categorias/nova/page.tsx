import { AdminDemoBanner, AdminPageHeader } from '@/components/admin/AdminUI';
import { CategoryForm } from '@/components/admin/CategoryForm';
import { saveCategory } from '@/app/admin/actions';
import { isDemoMode } from '@/lib/env';

export const dynamic = 'force-dynamic';

export default function NovaCategoriaPage() {
  const action = saveCategory.bind(null, null);
  return (
    <>
      <AdminPageHeader title="Nova categoria" />
      <AdminDemoBanner />
      <CategoryForm action={action} readOnly={isDemoMode} />
    </>
  );
}
