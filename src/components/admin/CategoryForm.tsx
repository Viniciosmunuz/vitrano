'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import { initialActionState, type ActionState } from '@/lib/action-state';
import type { Category } from '@/lib/types';
import { Field, FormMessage, TextArea, TextInput, Toggle } from './FormFields';
import { SubmitButton } from './SubmitButton';

type Action = (state: ActionState, formData: FormData) => Promise<ActionState>;

export function CategoryForm({
  action,
  category,
  readOnly = false,
}: {
  action: Action;
  category?: Category | null;
  readOnly?: boolean;
}) {
  const [state, formAction] = useActionState(action, initialActionState);
  const errors = state.errors ?? {};

  return (
    <form action={formAction} className="max-w-2xl space-y-6">
      <FormMessage message={state.message} ok={state.ok} />

      <section className="rounded-card border border-forest/10 bg-white p-6">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Nome *" name="name" error={errors.name} className="sm:col-span-2">
            <TextInput name="name" defaultValue={category?.name} error={errors.name} required maxLength={60} />
          </Field>

          <Field
            label="Endereço (slug)"
            name="slug"
            error={errors.slug}
            hint="Deixe em branco para gerar a partir do nome."
          >
            <TextInput name="slug" defaultValue={category?.slug} error={errors.slug} placeholder="casa-decoracao" />
          </Field>

          <Field
            label="Ícone"
            name="icon"
            hint="Nome de um ícone da biblioteca Lucide, ex.: Lamp, Laptop, Tag."
          >
            <TextInput name="icon" defaultValue={category?.icon ?? ''} placeholder="Lamp" />
          </Field>

          <Field label="Descrição" name="description" className="sm:col-span-2">
            <TextArea name="description" defaultValue={category?.description ?? ''} rows={3} />
          </Field>

          <Field label="Imagem (URL)" name="image_url" className="sm:col-span-2">
            <TextInput name="image_url" type="url" defaultValue={category?.image_url ?? ''} placeholder="https://..." />
          </Field>

          <Field label="Ordem de exibição" name="display_order" hint="Menor número aparece primeiro.">
            <TextInput name="display_order" type="number" defaultValue={category?.display_order ?? 0} />
          </Field>
        </div>

        <div className="mt-5">
          <Toggle
            name="is_active"
            label="Categoria ativa"
            description="Aparece no menu e nas listagens do site"
            defaultChecked={category?.is_active ?? true}
          />
        </div>
      </section>

      <div className="flex flex-wrap items-center gap-3">
        <SubmitButton disabled={readOnly}>{category ? 'Salvar alterações' : 'Cadastrar categoria'}</SubmitButton>
        <Link href="/admin/categorias" className="btn-ghost">
          Cancelar
        </Link>
      </div>
    </form>
  );
}
