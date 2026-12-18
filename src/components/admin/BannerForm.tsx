'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import { initialActionState, type ActionState } from '@/lib/action-state';
import type { Banner } from '@/lib/types';
import { Field, FormMessage, TextArea, TextInput, Toggle } from './FormFields';
import { SubmitButton } from './SubmitButton';

type Action = (state: ActionState, formData: FormData) => Promise<ActionState>;

export function BannerForm({
  action,
  banner,
  readOnly = false,
}: {
  action: Action;
  banner?: Banner | null;
  readOnly?: boolean;
}) {
  const [state, formAction] = useActionState(action, initialActionState);
  const errors = state.errors ?? {};

  return (
    <form action={formAction} className="max-w-2xl space-y-6">
      <FormMessage message={state.message} ok={state.ok} />

      <section className="rounded-card border border-forest/10 bg-white p-6">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Título *" name="title" error={errors.title} className="sm:col-span-2">
            <TextInput name="title" defaultValue={banner?.title} error={errors.title} required maxLength={90} />
          </Field>

          <Field label="Subtítulo" name="subtitle" className="sm:col-span-2">
            <TextArea name="subtitle" defaultValue={banner?.subtitle ?? ''} rows={3} />
          </Field>

          <Field label="Texto do botão" name="cta_label" hint="Ex.: Ver a seleção">
            <TextInput name="cta_label" defaultValue={banner?.cta_label ?? ''} maxLength={40} />
          </Field>

          <Field label="Link do botão" name="link_url" hint="Caminho interno (/produtos) ou URL completa.">
            <TextInput name="link_url" defaultValue={banner?.link_url ?? ''} placeholder="/produtos" />
          </Field>

          <Field label="Imagem (URL)" name="image_url" className="sm:col-span-2">
            <TextInput name="image_url" type="url" defaultValue={banner?.image_url ?? ''} placeholder="https://..." />
          </Field>

          <Field label="Ordem de exibição" name="display_order">
            <TextInput name="display_order" type="number" defaultValue={banner?.display_order ?? 0} />
          </Field>
        </div>

        <div className="mt-5">
          <Toggle
            name="is_active"
            label="Banner ativo"
            description="O primeiro banner ativo é usado na página inicial"
            defaultChecked={banner?.is_active ?? true}
          />
        </div>
      </section>

      <div className="flex flex-wrap items-center gap-3">
        <SubmitButton disabled={readOnly}>{banner ? 'Salvar alterações' : 'Cadastrar banner'}</SubmitButton>
        <Link href="/admin/banners" className="btn-ghost">
          Cancelar
        </Link>
      </div>
    </form>
  );
}
