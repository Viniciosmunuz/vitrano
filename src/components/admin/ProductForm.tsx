'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import { initialActionState, type ActionState } from '@/lib/action-state';
import type { Category, Product } from '@/lib/types';
import { Field, FormMessage, Select, TextArea, TextInput, Toggle } from './FormFields';
import { SubmitButton } from './SubmitButton';

type Action = (state: ActionState, formData: FormData) => Promise<ActionState>;

export function ProductForm({
  action,
  categories,
  product,
  readOnly = false,
}: {
  action: Action;
  categories: Category[];
  product?: Product | null;
  readOnly?: boolean;
}) {
  const [state, formAction] = useActionState(action, initialActionState);
  const errors = state.errors ?? {};

  return (
    <form action={formAction} className="space-y-7">
      <FormMessage message={state.message} ok={state.ok} />

      <section className="rounded-card border border-forest/10 bg-white p-6">
        <h2 className="mb-5 font-display text-[18px] font-semibold text-forest">Informações básicas</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Nome do produto *" name="name" error={errors.name} className="sm:col-span-2">
            <TextInput name="name" defaultValue={product?.name} error={errors.name} required maxLength={160} />
          </Field>

          <Field
            label="Endereço (slug)"
            name="slug"
            error={errors.slug}
            hint="Deixe em branco para gerar a partir do nome."
          >
            <TextInput name="slug" defaultValue={product?.slug} error={errors.slug} placeholder="fone-sem-fio" />
          </Field>

          <Field label="Categoria *" name="category_id" error={errors.category_id}>
            <Select name="category_id" defaultValue={product?.category_id ?? ''} error={errors.category_id} required>
              <option value="">Selecione…</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </Select>
          </Field>

          <Field label="Descrição" name="description" className="sm:col-span-2">
            <TextArea name="description" defaultValue={product?.description ?? ''} rows={5} />
          </Field>

          <Field
            label="Características"
            name="features"
            hint="Uma por linha."
            className="sm:col-span-2"
          >
            <TextArea name="features" defaultValue={product?.features.join('\n') ?? ''} rows={4} />
          </Field>
        </div>
      </section>

      <section className="rounded-card border border-forest/10 bg-white p-6">
        <h2 className="mb-5 font-display text-[18px] font-semibold text-forest">Preço e link</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Preço atual (R$)" name="price" error={errors.price}>
            <TextInput
              name="price"
              inputMode="decimal"
              defaultValue={product?.price ?? ''}
              error={errors.price}
              placeholder="199,90"
            />
          </Field>

          <Field
            label="Preço anterior (R$)"
            name="previous_price"
            error={errors.previous_price}
            hint="Só preencha se o preço realmente era maior: é daqui que sai o % de desconto."
          >
            <TextInput
              name="previous_price"
              inputMode="decimal"
              defaultValue={product?.previous_price ?? ''}
              error={errors.previous_price}
              placeholder="249,90"
            />
          </Field>

          <Field
            label="Link de afiliado *"
            name="affiliate_url"
            error={errors.affiliate_url}
            hint="URL completa gerada no programa de afiliados. É para onde o botão COMPRAR leva o visitante."
            className="sm:col-span-2"
          >
            <TextInput
              name="affiliate_url"
              type="url"
              defaultValue={product?.affiliate_url}
              error={errors.affiliate_url}
              placeholder="https://..."
              required
            />
          </Field>
        </div>
      </section>

      <section className="rounded-card border border-forest/10 bg-white p-6">
        <h2 className="mb-5 font-display text-[18px] font-semibold text-forest">Imagens</h2>
        <div className="grid gap-5">
          <Field
            label="Imagem principal (URL)"
            name="image_url"
            hint="Cole o endereço da imagem. Hospede em um domínio liberado em next.config.mjs."
          >
            <TextInput name="image_url" type="url" defaultValue={product?.image_url ?? ''} placeholder="https://..." />
          </Field>

          <Field label="Galeria (uma URL por linha)" name="gallery">
            <TextArea name="gallery" defaultValue={product?.gallery.join('\n') ?? ''} rows={3} />
          </Field>
        </div>
      </section>

      <section className="rounded-card border border-forest/10 bg-white p-6">
        <h2 className="mb-5 font-display text-[18px] font-semibold text-forest">Exibição</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <Toggle name="is_active" label="Ativo" description="Aparece na vitrine" defaultChecked={product?.is_active ?? true} />
          <Toggle name="is_featured" label="Destaque" description="Entra em “Produtos selecionados”" defaultChecked={product?.is_featured ?? false} />
          <Toggle name="is_deal" label="Oferta" description="Entra na categoria Ofertas" defaultChecked={product?.is_deal ?? false} />
          <Toggle name="is_find" label="Achadinho" description="Entra na página Achadinhos" defaultChecked={product?.is_find ?? false} />
        </div>
        <div className="mt-5 max-w-[220px]">
          <Field label="Ordem de exibição" name="display_order" hint="Menor número aparece primeiro.">
            <TextInput name="display_order" type="number" defaultValue={product?.display_order ?? 0} />
          </Field>
        </div>
      </section>

      <div className="flex flex-wrap items-center gap-3">
        <SubmitButton disabled={readOnly}>{product ? 'Salvar alterações' : 'Cadastrar produto'}</SubmitButton>
        <Link href="/admin/produtos" className="btn-ghost">
          Cancelar
        </Link>
        {readOnly ? (
          <span className="text-[13px] text-graphite/55">
            Conecte o Supabase para habilitar a gravação.
          </span>
        ) : null}
      </div>
    </form>
  );
}
