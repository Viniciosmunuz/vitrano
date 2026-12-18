'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createSupabaseServerClient, getAdminUser } from '@/lib/supabase/server';
import { isDemoMode } from '@/lib/env';
import { parseArticle, parseBanner, parseCategory, parseProduct } from '@/lib/validation';
import type { ActionState } from '@/lib/action-state';

const DEMO_MESSAGE =
  'Modo demonstração: conecte o Supabase (NEXT_PUBLIC_SUPABASE_URL e NEXT_PUBLIC_SUPABASE_ANON_KEY) para gravar dados.';

async function requireClient() {
  if (isDemoMode) return { error: DEMO_MESSAGE } as const;
  const user = await getAdminUser();
  if (!user) return { error: 'Sessão expirada. Faça login novamente.' } as const;
  const supabase = await createSupabaseServerClient();
  if (!supabase) return { error: DEMO_MESSAGE } as const;
  return { supabase } as const;
}

function refreshPublicPages() {
  revalidatePath('/', 'layout');
}

/* ------------------------------------------------------------------ */
/* Produtos                                                            */
/* ------------------------------------------------------------------ */

export async function saveProduct(
  productId: string | null,
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = parseProduct(formData);
  if (parsed.errors) return { ok: false, errors: parsed.errors, message: 'Revise os campos destacados.' };

  const client = await requireClient();
  if ('error' in client) return { ok: false, message: client.error };

  const payload = { ...parsed.data!, updated_at: new Date().toISOString() };

  const { error } = productId
    ? await client.supabase.from('products').update(payload).eq('id', productId)
    : await client.supabase.from('products').insert(payload);

  if (error) {
    const message = error.code === '23505'
      ? 'Já existe um produto com este endereço (slug). Altere o campo "Endereço (slug)".'
      : `Não foi possível salvar: ${error.message}`;
    return { ok: false, message };
  }

  refreshPublicPages();
  redirect('/admin/produtos?salvo=1');
}

export async function deleteProduct(formData: FormData): Promise<void> {
  const id = String(formData.get('id') ?? '');
  const client = await requireClient();
  if ('error' in client || !id) return;
  await client.supabase.from('products').delete().eq('id', id);
  refreshPublicPages();
  revalidatePath('/admin/produtos');
}

export async function toggleProductField(formData: FormData): Promise<void> {
  const id = String(formData.get('id') ?? '');
  const field = String(formData.get('field') ?? '');
  const value = formData.get('value') === 'true';
  const allowed = ['is_active', 'is_featured', 'is_deal', 'is_find'];
  const client = await requireClient();
  if ('error' in client || !id || !allowed.includes(field)) return;
  await client.supabase.from('products').update({ [field]: !value }).eq('id', id);
  refreshPublicPages();
  revalidatePath('/admin/produtos');
}

/* ------------------------------------------------------------------ */
/* Categorias                                                          */
/* ------------------------------------------------------------------ */

export async function saveCategory(
  categoryId: string | null,
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = parseCategory(formData);
  if (parsed.errors) return { ok: false, errors: parsed.errors, message: 'Revise os campos destacados.' };

  const client = await requireClient();
  if ('error' in client) return { ok: false, message: client.error };

  const { error } = categoryId
    ? await client.supabase.from('categories').update(parsed.data!).eq('id', categoryId)
    : await client.supabase.from('categories').insert(parsed.data!);

  if (error) {
    const message = error.code === '23505'
      ? 'Já existe uma categoria com este endereço (slug).'
      : `Não foi possível salvar: ${error.message}`;
    return { ok: false, message };
  }

  refreshPublicPages();
  redirect('/admin/categorias?salvo=1');
}

export async function deleteCategory(formData: FormData): Promise<void> {
  const id = String(formData.get('id') ?? '');
  const client = await requireClient();
  if ('error' in client || !id) return;
  await client.supabase.from('categories').delete().eq('id', id);
  refreshPublicPages();
  revalidatePath('/admin/categorias');
}

export async function toggleCategoryActive(formData: FormData): Promise<void> {
  const id = String(formData.get('id') ?? '');
  const value = formData.get('value') === 'true';
  const client = await requireClient();
  if ('error' in client || !id) return;
  await client.supabase.from('categories').update({ is_active: !value }).eq('id', id);
  refreshPublicPages();
  revalidatePath('/admin/categorias');
}

/* ------------------------------------------------------------------ */
/* Banners                                                             */
/* ------------------------------------------------------------------ */

export async function saveBanner(
  bannerId: string | null,
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = parseBanner(formData);
  if (parsed.errors) return { ok: false, errors: parsed.errors, message: 'Revise os campos destacados.' };

  const client = await requireClient();
  if ('error' in client) return { ok: false, message: client.error };

  const { error } = bannerId
    ? await client.supabase.from('banners').update(parsed.data!).eq('id', bannerId)
    : await client.supabase.from('banners').insert(parsed.data!);

  if (error) return { ok: false, message: `Não foi possível salvar: ${error.message}` };

  refreshPublicPages();
  redirect('/admin/banners?salvo=1');
}

export async function deleteBanner(formData: FormData): Promise<void> {
  const id = String(formData.get('id') ?? '');
  const client = await requireClient();
  if ('error' in client || !id) return;
  await client.supabase.from('banners').delete().eq('id', id);
  refreshPublicPages();
  revalidatePath('/admin/banners');
}

/* ------------------------------------------------------------------ */
/* Sessao                                                              */
/* ------------------------------------------------------------------ */

export async function signOutAction(): Promise<void> {
  const supabase = await createSupabaseServerClient();
  if (supabase) await supabase.auth.signOut();
  redirect('/admin/login');
}

/* ------------------------------------------------------------------ */
/* Conteudos (artigos)                                                 */
/* ------------------------------------------------------------------ */

export async function saveArticle(
  articleId: string | null,
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = parseArticle(formData);
  if (parsed.errors) return { ok: false, errors: parsed.errors, message: 'Revise os campos destacados.' };

  const client = await requireClient();
  if ('error' in client) return { ok: false, message: client.error };

  const { error } = articleId
    ? await client.supabase.from('articles').update(parsed.data!).eq('id', articleId)
    : await client.supabase.from('articles').insert(parsed.data!);

  if (error) {
    const message = error.code === '23505'
      ? 'Já existe um conteúdo com este endereço (slug).'
      : `Não foi possível salvar: ${error.message}`;
    return { ok: false, message };
  }

  refreshPublicPages();
  redirect('/admin/conteudos?salvo=1');
}

export async function deleteArticle(formData: FormData): Promise<void> {
  const id = String(formData.get('id') ?? '');
  const client = await requireClient();
  if ('error' in client || !id) return;
  await client.supabase.from('articles').delete().eq('id', id);
  refreshPublicPages();
  revalidatePath('/admin/conteudos');
}

export async function toggleArticlePublished(formData: FormData): Promise<void> {
  const id = String(formData.get('id') ?? '');
  const value = formData.get('value') === 'true';
  const client = await requireClient();
  if ('error' in client || !id) return;
  await client.supabase
    .from('articles')
    .update({
      is_published: !value,
      ...(value ? {} : { published_at: new Date().toISOString() }),
    })
    .eq('id', id);
  refreshPublicPages();
  revalidatePath('/admin/conteudos');
}
