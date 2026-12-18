import { AdminDemoBanner, AdminPageHeader } from '@/components/admin/AdminUI';
import { ArticleForm } from '@/components/admin/ArticleForm';
import { saveArticle } from '@/app/admin/actions';
import { isDemoMode } from '@/lib/env';

export const dynamic = 'force-dynamic';

export default function NovoConteudoPage() {
  const action = saveArticle.bind(null, null);
  return (
    <>
      <AdminPageHeader title="Novo conteúdo" description="Guias e recomendações para atrair tráfego orgânico." />
      <AdminDemoBanner />
      <ArticleForm action={action} readOnly={isDemoMode} />
    </>
  );
}
