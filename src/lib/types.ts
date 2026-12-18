export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  icon: string | null;
  display_order: number;
  is_active: boolean;
  created_at?: string;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  features: string[];
  price: number | null;
  previous_price: number | null;
  image_url: string | null;
  gallery: string[];
  affiliate_url: string;
  category_id: string | null;
  category?: Pick<Category, 'id' | 'name' | 'slug'> | null;
  is_active: boolean;
  is_featured: boolean;
  is_deal: boolean;
  is_find: boolean;
  views: number;
  display_order: number;
  created_at?: string;
  updated_at?: string;
};

export type Banner = {
  id: string;
  title: string;
  subtitle: string | null;
  image_url: string | null;
  link_url: string | null;
  cta_label: string | null;
  display_order: number;
  is_active: boolean;
};

export type Article = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  cover_image_url: string | null;
  published_at: string | null;
  is_published: boolean;
  reading_minutes: number;
};

export type ProductSort = 'relevance' | 'price-asc' | 'price-desc' | 'discount' | 'newest';

export type ProductQuery = {
  categorySlug?: string;
  search?: string;
  sort?: ProductSort;
  featured?: boolean;
  deals?: boolean;
  finds?: boolean;
  limit?: number;
  excludeId?: string;
};
