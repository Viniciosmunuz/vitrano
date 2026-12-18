import { redirect } from 'next/navigation';
import { AdminShell } from '@/components/admin/AdminShell';
import { getAdminUser } from '@/lib/supabase/server';
import { isDemoMode } from '@/lib/env';

export default async function PainelLayout({ children }: { children: React.ReactNode }) {
  const user = isDemoMode ? null : await getAdminUser();
  if (!isDemoMode && !user) redirect('/admin/login');

  return <AdminShell userEmail={user?.email ?? null}>{children}</AdminShell>;
}
