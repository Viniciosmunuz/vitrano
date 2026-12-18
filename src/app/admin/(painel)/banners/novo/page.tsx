import { AdminDemoBanner, AdminPageHeader } from '@/components/admin/AdminUI';
import { BannerForm } from '@/components/admin/BannerForm';
import { saveBanner } from '@/app/admin/actions';
import { isDemoMode } from '@/lib/env';

export const dynamic = 'force-dynamic';

export default function NovoBannerPage() {
  const action = saveBanner.bind(null, null);
  return (
    <>
      <AdminPageHeader title="Novo banner" />
      <AdminDemoBanner />
      <BannerForm action={action} readOnly={isDemoMode} />
    </>
  );
}
