import { slugify } from '@/lib/utils';

export type FieldErrors = Record<string, string>;

function text(form: FormData, key: string): string {
  return String(form.get(key) ?? '').trim();
}

function optionalText(form: FormData, key: string): string | null {
  const value = text(form, key);
  return value ? value : null;
}

function number(form: FormData, key: string): number | null {
  const raw = text(form, key).replace(/\./g, '').replace(',', '.');
  if (!raw) return null;
  const value = Number(raw);
  return Number.isFinite(value) ? value : null;
}

function bool(form: FormData, key: string): boolean {
  return form.get(key) === 'on' || form.get(key) === 'true';
}

function list(form: FormData, key: string): string[] {
  return text(form, key)
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

export type ProductInput = {
  name: string;
  slug: string;
  description: string | null;
  features: string[];
  price: number | null;
  previous_price: number | null;
  image_url: string | null;
  gallery: string[];
  affiliate_url: string;
  category_id: string;
  is_active: boolean;
  is_featured: boolean;
  is_deal: boolean;
  is_find: boolean;
  display_order: number;
};

export function parseProduct(form: FormData): { data?: ProductInput; errors?: FieldErrors } {
  const errors: FieldErrors = {};

  const name = text(form, 'name');
  if (!name) errors.name = 'Informe o nome do produto.';

  const category_id = text(form, 'category_id');
  if (!category_id) errors.category_id = 'Selecione uma categoria.';

  const affiliate_url = text(form, 'affiliate_url');
  if (!affiliate_url) {
    errors.affiliate_url = 'Informe o link de afiliado do produto.';
  } else {
    try {
      const url = new URL(affiliate_url);
      if (url.protocol !== 'https:' && url.protocol !== 'http:') {
        errors.affiliate_url = 'O link deve começar com https://';
      }
    } catch {
      errors.affiliate_url = 'Link inválido. Cole a URL completa, começando com https://';
    }
  }

  const price = number(form, 'price');
  const previous_price = number(form, 'previous_price');
  if (price !== null && price < 0) errors.price = 'O preço não pode ser negativo.';
  if (previous_price !== null && price !== null && previous_price <= price) {
    errors.previous_price = 'O preço anterior precisa ser maior que o preço atual.';
  }

  const slugField = text(form, 'slug');
  const slug = slugify(slugField || name);
  if (!slug) errors.slug = 'Não foi possível gerar o endereço (slug) do produto.';

  if (Object.keys(errors).length) return { errors };

  return {
    data: {
      name,
      slug,
      description: optionalText(form, 'description'),
      features: list(form, 'features'),
      price,
      previous_price,
      image_url: optionalText(form, 'image_url'),
      gallery: list(form, 'gallery'),
      affiliate_url,
      category_id,
      is_active: bool(form, 'is_active'),
      is_featured: bool(form, 'is_featured'),
      is_deal: bool(form, 'is_deal'),
      is_find: bool(form, 'is_find'),
      display_order: number(form, 'display_order') ?? 0,
    },
  };
}

export type CategoryInput = {
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  icon: string | null;
  display_order: number;
  is_active: boolean;
};

export function parseCategory(form: FormData): { data?: CategoryInput; errors?: FieldErrors } {
  const errors: FieldErrors = {};
  const name = text(form, 'name');
  if (!name) errors.name = 'Informe o nome da categoria.';

  const slug = slugify(text(form, 'slug') || name);
  if (!slug) errors.slug = 'Não foi possível gerar o endereço (slug) da categoria.';

  if (Object.keys(errors).length) return { errors };

  return {
    data: {
      name,
      slug,
      description: optionalText(form, 'description'),
      image_url: optionalText(form, 'image_url'),
      icon: optionalText(form, 'icon'),
      display_order: number(form, 'display_order') ?? 0,
      is_active: bool(form, 'is_active'),
    },
  };
}

export type BannerInput = {
  title: string;
  subtitle: string | null;
  image_url: string | null;
  link_url: string | null;
  cta_label: string | null;
  display_order: number;
  is_active: boolean;
};

export function parseBanner(form: FormData): { data?: BannerInput; errors?: FieldErrors } {
  const errors: FieldErrors = {};
  const title = text(form, 'title');
  if (!title) errors.title = 'Informe o título do banner.';

  if (Object.keys(errors).length) return { errors };

  return {
    data: {
      title,
      subtitle: optionalText(form, 'subtitle'),
      image_url: optionalText(form, 'image_url'),
      link_url: optionalText(form, 'link_url'),
      cta_label: optionalText(form, 'cta_label'),
      display_order: number(form, 'display_order') ?? 0,
      is_active: bool(form, 'is_active'),
    },
  };
}

export type ArticleInput = {
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  cover_image_url: string | null;
  reading_minutes: number;
  is_published: boolean;
  published_at: string | null;
};

export function parseArticle(form: FormData): { data?: ArticleInput; errors?: FieldErrors } {
  const errors: FieldErrors = {};

  const title = text(form, 'title');
  if (!title) errors.title = 'Informe o título do conteúdo.';

  const content = text(form, 'content');
  if (!content) errors.content = 'Escreva o texto do conteúdo.';

  const slug = slugify(text(form, 'slug') || title);
  if (!slug) errors.slug = 'Não foi possível gerar o endereço (slug) do conteúdo.';

  if (Object.keys(errors).length) return { errors };

  const isPublished = bool(form, 'is_published');
  const publishedAtField = text(form, 'published_at');

  // ~200 palavras por minuto, arredondado para cima.
  const words = content.split(/\s+/).filter(Boolean).length;
  const estimated = Math.max(1, Math.ceil(words / 200));

  return {
    data: {
      title,
      slug,
      excerpt: optionalText(form, 'excerpt'),
      content,
      cover_image_url: optionalText(form, 'cover_image_url'),
      reading_minutes: number(form, 'reading_minutes') || estimated,
      is_published: isPublished,
      published_at: publishedAtField
        ? new Date(publishedAtField).toISOString()
        : isPublished
          ? new Date().toISOString()
          : null,
    },
  };
}
