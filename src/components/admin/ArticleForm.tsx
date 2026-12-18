'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import { initialActionState, type ActionState } from '@/lib/action-state';
import type { Article } from '@/lib/types';
import { Field, FormMessage, TextArea, TextInput, Toggle } from './FormFields';
import { SubmitButton } from './SubmitButton';

type Action = (state: ActionState, formData: FormData) => Promise<ActionState>;

export function ArticleForm({
  action,
  article,
  readOnly = false,
}: {
  action: Action;
  article?: Article | null;
  readOnly?: boolean;
}) {
  const [state, formAction] = useActionState(action, initialActionState);
  const errors = state.errors ?? {};
  const publishedDate = article?.published_at ? article.published_at.slice(0, 10) : '';

  return (
    <form action={formAction} className="space-y-6">
      <FormMessage message={state.message} ok={state.ok} />

      <section className="rounded-card border border-forest/10 bg-white p-6">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Título *" name="title" error={errors.title} className="sm:col-span-2">
            <TextInput name="title" defaultValue={article?.title} error={errors.title} required maxLength={120} />
          </Field>

          <Field
            label="Endereço (slug)"
            name="slug"
            error={errors.slug}
            hint="Deixe em branco para gerar a partir do título."
          >
            <TextInput name="slug" defaultValue={article?.slug} error={errors.slug} />
          </Field>

          <Field label="Data de publicação" name="published_at" hint="Em branco: usa a data de hoje ao publicar.">
            <TextInput name="published_at" type="date" defaultValue={publishedDate} />
          </Field>

          <Field
            label="Resumo"
            name="excerpt"
            hint="Uma ou duas linhas. Aparece nas listagens e na meta description."
            className="sm:col-span-2"
          >
            <TextArea name="excerpt" defaultValue={article?.excerpt ?? ''} rows={2} maxLength={220} />
          </Field>

          <Field label="Imagem de capa (URL)" name="cover_image_url" className="sm:col-span-2">
            <TextInput
              name="cover_image_url"
              type="url"
              defaultValue={article?.cover_image_url ?? ''}
              placeholder="https://..."
            />
          </Field>
        </div>
      </section>

      <section className="rounded-card border border-forest/10 bg-white p-6">
        <Field
          label="Texto *"
          name="content"
          error={errors.content}
          hint="Separe parágrafos com uma linha em branco. Use ## para subtítulos e - para listas."
        >
          <TextArea
            name="content"
            defaultValue={article?.content ?? ''}
            error={errors.content}
            rows={20}
            required
            className="min-h-[420px] font-mono text-[13.5px] leading-relaxed"
          />
        </Field>
      </section>

      <section className="rounded-card border border-forest/10 bg-white p-6">
        <div className="grid gap-5 sm:grid-cols-2">
          <Toggle
            name="is_published"
            label="Publicado"
            description="Aparece em /conteudos e no sitemap"
            defaultChecked={article?.is_published ?? false}
          />
          <Field
            label="Tempo de leitura (min)"
            name="reading_minutes"
            hint="Em branco: calculado pelo tamanho do texto."
          >
            <TextInput name="reading_minutes" type="number" min={1} defaultValue={article?.reading_minutes ?? ''} />
          </Field>
        </div>
      </section>

      <div className="flex flex-wrap items-center gap-3">
        <SubmitButton disabled={readOnly}>{article ? 'Salvar alterações' : 'Criar conteúdo'}</SubmitButton>
        <Link href="/admin/conteudos" className="btn-ghost">
          Cancelar
        </Link>
      </div>
    </form>
  );
}
