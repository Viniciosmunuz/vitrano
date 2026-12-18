import { notFound } from 'next/navigation';
import { AdminDemoBanner, AdminPageHeader } from '@/components/admin/AdminUI';
import { BannerForm } from '@/components/admin/BannerForm';
import { getAdminBannerById } from '@/lib/data/repository';
import { saveBanner } from '@/app/admin/actions';
import { isDemoMode } from '@/lib/env';

export const dynamic = 'force-dynamic';

export default async function EditarBannerPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const banner = await getAdminBannerById(id);
  if (!banner) notFound();

  const action = saveBanner.bind(null, banner.id);

  return (
    <>
      <AdminPageHeader title="Editar banner" description={banner.title} />
      <AdminDemoBanner />
      <BannerForm action={action} banner={banner} readOnly={isDemoMode} />
    </>
  );
}
