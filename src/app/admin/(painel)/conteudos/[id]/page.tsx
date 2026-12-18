import { notFound } from 'next/navigation';
import { AdminDemoBanner, AdminPageHeader } from '@/components/admin/AdminUI';
import { ArticleForm } from '@/components/admin/ArticleForm';
import { getAdminArticleById } from '@/lib/data/repository';
import { saveArticle } from '@/app/admin/actions';
import { isDemoMode } from '@/lib/env';

export const dynamic = 'force-dynamic';

export default async function EditarConteudoPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const article = await getAdminArticleById(id);
  if (!article) notFound();

  const action = saveArticle.bind(null, article.id);

  return (
    <>
      <AdminPageHeader title="Editar conteúdo" description={article.title} />
      <AdminDemoBanner />
      <ArticleForm action={action} article={article} readOnly={isDemoMode} />
    </>
  );
}
